export default function VoucherCard({ nome, valor, plataforma }) {
return (
<div className="card">
<h3>{nome}</h3>
<p>{plataforma}</p>
<strong>R$ {valor}</strong>
<a
href="https://wa.me/5565993546706"
target="_blank"
rel="noreferrer"
>
Comprar
</a>
</div>
)
}
