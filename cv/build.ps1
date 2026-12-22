<#
  Gera os 4 PDFs do currículo do site e os copia para content/cv/.
  Uso:  npm run cv:build        (ou: pwsh -NoProfile -File cv/build.ps1)
  Fontes: cv/Curriculo_site_PT.md e cv/Resume_site_EN.md; cada uma gera a variante normal e a
  "conservadora" (sem os trechos marcados .ia).
  Requer pandoc 3.9 e Google Chrome (usado só para imprimir o HTML em PDF).

  Tudo ou nada: os 4 PDFs são gerados e conferidos em cv/dist/ e só então copiados de uma vez
  para content/cv/. Se qualquer passo falhar, o script sai com código diferente de 0 e
  content/cv/ não é alterado.
#>
param(
  [string]$Chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
)

$ErrorActionPreference = 'Stop'
$inicio = Get-Date

$raiz    = Split-Path -Parent $PSScriptRoot
$cv      = Join-Path $raiz 'cv'
$dist    = Join-Path $cv 'dist'
$destino = Join-Path (Join-Path $raiz 'content') 'cv'
$css     = Join-Path $cv 'resume.css'
$filtro  = Join-Path $cv 'filtro_conservador.lua'
$maxBytes = 300 * 1024   # CV_MAX_BYTES em src/content/cv.ts

# Texto de origem (sem extensão) -> nome do PDF em content/cv/ (normal e conservador).
$fontes = @(
  @{ Base = 'Curriculo_site_PT'; Idioma = 'pt-BR' },
  @{ Base = 'Resume_site_EN';    Idioma = 'en' }
)

if (-not (Get-Command pandoc -ErrorAction SilentlyContinue)) { throw 'pandoc não encontrado no PATH.' }
if (-not (Test-Path -LiteralPath $Chrome)) { throw "Chrome não encontrado em $Chrome (use -Chrome <caminho>)." }
if (-not (Test-Path -LiteralPath $destino)) { throw "Pasta de destino não existe: $destino" }
New-Item -ItemType Directory -Force $dist | Out-Null

$perfil = Join-Path ([IO.Path]::GetTempPath()) ("cv-chrome-" + [guid]::NewGuid().ToString('N'))
$gerados = @()   # pares origem (cv/dist) -> destino (content/cv)

try {
  foreach ($fonte in $fontes) {
    $md = Join-Path $cv ($fonte.Base + '.md')
    if (-not (Test-Path -LiteralPath $md)) { throw "Fonte não existe: $md" }

    foreach ($variante in @('', '_conservador')) {
      $nome = $fonte.Base + $variante
      $extra = @()
      if ($variante) { $extra = @('--lua-filter', $filtro, '-M', 'conservador') }

      $html = Join-Path $dist "$nome.html"
      $pdf  = Join-Path $dist "$nome.pdf"
      if (Test-Path -LiteralPath $pdf) { Remove-Item -LiteralPath $pdf -Force }

      pandoc $md -f markdown -t html5 --standalone --embed-resources --css $css @extra -o $html
      if ($LASTEXITCODE) { throw "pandoc falhou em $nome (código $LASTEXITCODE)." }

      # Perfil temporário: sem ele o Chrome já aberto recebe o pedido e não gera o PDF.
      $url = ([Uri]$html).AbsoluteUri
      $argumentos = @(
        '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
        "--user-data-dir=`"$perfil`"", "--print-to-pdf=`"$pdf`"", "`"$url`""
      )
      $processo = Start-Process -FilePath $Chrome -ArgumentList $argumentos -Wait -PassThru -WindowStyle Hidden
      if ($processo.ExitCode) { throw "Chrome saiu com código $($processo.ExitCode) em $nome." }
      Remove-Item -LiteralPath $html -Force   # o HTML é intermediário

      if (-not (Test-Path -LiteralPath $pdf)) { throw "Chrome não gerou o PDF de $nome." }
      $arquivo = Get-Item -LiteralPath $pdf
      if ($arquivo.LastWriteTime -lt $inicio) { throw "O PDF de $nome é anterior a esta execução (PDF antigo): $pdf" }
      if ($arquivo.Length -gt $maxBytes) { throw "O PDF de $nome tem $($arquivo.Length) bytes (limite $maxBytes)." }
      $cabecalho = [Text.Encoding]::ASCII.GetString([IO.File]::ReadAllBytes($pdf)[0..3])
      if ($cabecalho -ne '%PDF') { throw "O arquivo de $nome não começa com %PDF." }

      $sufixo = if ($variante) { '.conservador' } else { '' }
      $gerados += , @($pdf, (Join-Path $destino ($fonte.Idioma + $sufixo + '.pdf')))
    }
  }
}
finally {
  if (Test-Path -LiteralPath $perfil) { Remove-Item -LiteralPath $perfil -Recurse -Force -ErrorAction SilentlyContinue }
}

# Os 4 passaram: só agora content/cv/ é tocado.
foreach ($par in $gerados) {
  Copy-Item -LiteralPath $par[0] -Destination $par[1] -Force
  $copiado = Get-Item -LiteralPath $par[1]
  Write-Host ("OK  content/cv/{0}  {1} bytes  {2:yyyy-MM-dd HH:mm:ss}" -f $copiado.Name, $copiado.Length, $copiado.LastWriteTime)
}
