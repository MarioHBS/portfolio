-- Remove trechos marcados com a classe `ia` quando o build usa `-M conservador`.
-- Marcação no Markdown: [texto]{.ia} (inline) ou ::: {.ia} ... ::: (bloco).
function Pandoc(doc)
  if not doc.meta.conservador then
    return nil
  end
  return doc:walk({
    Span = function(s)
      if s.classes:includes('ia') then return {} end
    end,
    Div = function(d)
      if d.classes:includes('ia') then return {} end
    end,
  })
end
