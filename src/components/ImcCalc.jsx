
import Button from "../components/Button";
import styles from "./ImcCalc.module.css";
import { useState } from "react";
import { data } from "../data/data";

const ImcCalc = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [imcInfo, setImcInfo] = useState(null);

  const clearForm = () => {
    setHeight("");
    setWeight("");
    setImcInfo(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const heightValue = Number(height.replace(",", "."));
    const weightValue = Number(weight.replace(",", "."));

    if (
      !Number.isFinite(heightValue) ||
      !Number.isFinite(weightValue) ||
      heightValue <= 0 ||
      weightValue <= 0
    ) {
      alert("Informe uma altura e um peso válidos!");
      return;
    }

    const imc = weightValue / (heightValue * heightValue);

    const info = data.find(
      (item) => imc >= item.min && imc <= item.max
    );

    if (!info || !Number.isFinite(imc)) {
      alert("Não foi possível calcular seu IMC.");
      return;
    }

    setImcInfo({
      ...info,
      value: imc.toFixed(2),
    });
  };

  return (
    <div className={styles.container}>
      <h2>Calculadora de IMC</h2>

      <form onSubmit={handleSubmit}>
        <div className={styles.formInputs}>
          <div className={styles.formControl}>
            <label htmlFor="height">Altura</label>
            <input
              type="text"
              name="height"
              id="height"
              placeholder="Exemplo: 1,75"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>

          <div className={styles.formControl}>
            <label htmlFor="weight">Peso</label>
            <input
              type="text"
              name="weight"
              id="weight"
              placeholder="Exemplo: 80"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.actions}>
          <Button type="submit" id="calc-btn" text="Calcular" />

          <Button
            id="clear-btn"
            text="Limpar"
            type="button"
            action={clearForm}
          />
        </div>
      </form>

      {imcInfo && (
        <div className={`${styles.result} ${styles[imcInfo.infoclass]}`}>
          <span className={styles.resultLabel}>SEU RESULTADO</span>

          <h3>{imcInfo.value}</h3>

          <div className={styles.classification}>
            {imcInfo.info}
          </div>

          <div className={styles.resultDetails}>
            <div>
              <span>Faixa de IMC</span>
              <strong>{imcInfo.classification}</strong>
            </div>

            {imcInfo.obesity !== "0" && (
              <div>
                <span>Classe de obesidade</span>
                <strong>{imcInfo.obesity}</strong>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImcCalc;
