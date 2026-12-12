import React from "react";
import type { CSSProperties } from "react";
import "./print.css";

export type PassportPrintData = {
  photoUrl: string;
  surname: string;
  name: string;
  nationality: string;
  birthDate: string;
  issueDate: string;
  expiryDate: string;
  passportType: string;
  passportNumber: string;
  birthCity?: string;
  birthCountry?: string;
  issuedCity?: string;
};

type Props = { data: PassportPrintData; autoPrint?: boolean };

const text = (value?: string) => (value ?? "").trim();

export default function PassportPrint({ data, autoPrint = false }: Props) {
  React.useEffect(() => {
    if (!autoPrint) return;
    const timer = window.setTimeout(() => window.print(), 300);
    return () => window.clearTimeout(timer);
  }, [autoPrint]);

  const fields = [
    { key: "surname", label: "SOYADI", value: data.surname, x: 53, y: 31 },
    { key: "name", label: "ADI", value: data.name, x: 53, y: 43 },
    { key: "nationality", label: "UYRUĞU", value: text(data.nationality) || text(data.birthCountry), x: 53, y: 55 },
    { key: "birthDate", label: "DOĞUM TARİHİ", value: data.birthDate, x: 53, y: 67 },
    { key: "issueDate", label: "VERİLİŞ TARİHİ", value: data.issueDate, x: 53, y: 79 },
    { key: "expiryDate", label: "GEÇERLİLİK TARİHİ", value: data.expiryDate, x: 91, y: 67 },
    { key: "passportType", label: "PASAPORT TÜRÜ", value: data.passportType, x: 91, y: 43 },
    { key: "issuedCity", label: "VERİLDİĞİ ŞEHİR", value: "İSTANBUL", x: 91, y: 55 },
  ];

  return (
    <main className="passport-print-root">
      <div className="print-toolbar">
        <button type="button" onClick={() => window.print()}>Pasaportu yazdır</button>
        <span>A6 yatay • 130 × 90 mm pasaport alanı • Fotoğraf 30 × 40 mm</span>
      </div>
      <section className="passport-sheet" aria-label="Pasaport baskı alanı">
        <div className="passport-area">
          {data.photoUrl && <img className="passport-photo" src={data.photoUrl} alt="Pasaport fotoğrafı" />}
          {fields.map((field) => (
            <div className={`passport-field passport-field-${field.key}`} key={field.key}
              style={{ left: `${field.x + 3}mm`, top: `${field.y - 3}mm` } as CSSProperties}>
              <span className="passport-value">{text(field.value)}</span>
            </div>
          ))}
          <div className="passport-number">{text(data.passportNumber)}</div>
        </div>
      </section>
    </main>
  );
}
