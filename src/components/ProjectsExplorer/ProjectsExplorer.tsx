"use client";

import { Fragment, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import type { Area, ProjectType } from "@/content/taxonomy";
import { availableOptions, isFiltering, matchesFilter, NO_FILTER, type Filter } from "./filter";
import styles from "./ProjectsExplorer.module.css";

export type ExplorerItem = { id: string; areas: Area[]; type: ProjectType; node: ReactNode };

type Props = { cards: ExplorerItem[]; rows: ExplorerItem[] };

const subscribe = () => () => {};

type GroupProps<Value extends string> = {
  legend: string;
  name: string;
  options: { value: Value; label: string }[];
  selected: Value;
  disabled: boolean;
  onSelect: (value: Value) => void;
};

function RadioGroup<Value extends string>({ legend, name, options, selected, disabled, onSelect }: GroupProps<Value>) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{legend}</legend>
      {options.map((option) => (
        <label key={option.value} className={styles.option}>
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={selected === option.value}
            disabled={disabled}
            autoComplete="off"
            onChange={() => onSelect(option.value)}
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}

/**
 * Lista de projetos com filtro por área e tipo, sem recarregar a página. Os itens chegam prontos do servidor.
 * Antes da hidratação (e sem JavaScript) os controles ficam desabilitados e todos os itens aparecem.
 */
export default function ProjectsExplorer({ cards, rows }: Props) {
  const t = useTranslations("Projects");
  const areas = useTranslations("Areas");
  const types = useTranslations("Types");
  const [filter, setFilter] = useState<Filter>(NO_FILTER);
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const status = useRef<HTMLParagraphElement>(null);
  const othersId = useId();

  const items = [...cards, ...rows];
  const options = availableOptions(items);
  const visibleCards = cards.filter((item) => matchesFilter(item, filter));
  const visibleRows = rows.filter((item) => matchesFilter(item, filter));
  const count = visibleCards.length + visibleRows.length;

  function clear() {
    setFilter(NO_FILTER);
    // O botão some junto com o filtro: o foco vai para o contador, para o teclado não perder a posição.
    status.current?.focus();
  }

  return (
    <div className={styles.explorer}>
      {items.length > 0 ? (
        <div className={styles.filters}>
          <RadioGroup<Filter["area"]>
            legend={t("filters.area")}
            name="area"
            options={[
              { value: "all", label: t("filters.allAreas") },
              ...options.areas.map((area) => ({ value: area, label: areas(area) })),
            ]}
            selected={filter.area}
            disabled={!hydrated}
            onSelect={(area) => setFilter((current) => ({ ...current, area }))}
          />
          <RadioGroup<Filter["type"]>
            legend={t("filters.type")}
            name="type"
            options={[
              { value: "all", label: t("filters.allTypes") },
              ...options.types.map((type) => ({ value: type, label: types(type) })),
            ]}
            selected={filter.type}
            disabled={!hydrated}
            onSelect={(type) => setFilter((current) => ({ ...current, type }))}
          />
        </div>
      ) : null}

      <div className={styles.summary}>
        <p ref={status} role="status" tabIndex={-1} className={styles.count}>
          {t("count", { count })}
        </p>
        {isFiltering(filter) ? (
          <button type="button" className={styles.clear} onClick={clear}>
            {t("clear")}
          </button>
        ) : null}
      </div>
      {count === 0 ? <p>{t("noResults")}</p> : null}

      {visibleCards.length > 0 ? (
        <section className={styles.section}>
          <h2 className={styles.heading}>{t("featured.title")}</h2>
          <ul className={styles.cards}>
            {visibleCards.map((item) => (
              <li key={item.id}>{item.node}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {visibleRows.length > 0 ? (
        <section className={styles.section}>
          <h2 id={othersId} className={styles.heading}>
            {t("others.title")}
          </h2>
          <table aria-labelledby={othersId} className={styles.table}>
            <thead>
              <tr>
                <th scope="col" className={styles.columnTitle}>
                  {t("table.project")}
                </th>
                <th scope="col" className={styles.columnTitle}>
                  {t("table.period")}
                </th>
                <th scope="col" className={styles.columnTitle}>
                  {t("table.links")}
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((item) => (
                <Fragment key={item.id}>{item.node}</Fragment>
              ))}
            </tbody>
          </table>
        </section>
      ) : null}
    </div>
  );
}
