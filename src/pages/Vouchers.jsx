import { vouchers } from "../data/vouchers";

export default function Vouchers() {
  return (
    <>
      <h2>Vouchers disponíveis</h2>
      <ul>
        {vouchers.map(v => (
          <li key={v.id}>
            {v.nome} — {v.plataforma} — R$ {v.valor}
          </li>
        ))}
      </ul>
    </>
  );
}
