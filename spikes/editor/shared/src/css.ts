export const storefrontCss = `
*{box-sizing:border-box}body{margin:0}
.store{font-family:var(--font-body);font-size:var(--fs-body);line-height:var(--lh-body);color:#2D2326;background:#FBF6F3}
.sec{background:var(--bg);color:var(--text);padding:var(--section-y) 0}
.wrap{max-width:var(--container);margin:0 auto;padding:0 var(--gutter)}
h1,h2,h3{font-family:var(--font-heading);color:var(--heading);line-height:var(--lh-heading);font-weight:600;margin:0 0 .5em}
h1{font-size:var(--fs-h1)}h2{font-size:var(--fs-h2);text-align:center}h3{font-size:1rem;font-family:var(--font-body);font-weight:600;margin:.75em 0 .25em}
img{display:block;max-width:100%;height:auto}
a{color:var(--link)}
.btn{display:inline-flex;align-items:center;height:var(--btn-md);padding:0 28px;border-radius:var(--r-button);background:var(--btn-bg);color:var(--btn-text);text-decoration:none;font-weight:600;transition:opacity var(--motion)}
.btn:hover{opacity:.9}
.lead{color:var(--muted);font-size:1.0625rem}
.eyebrow{text-transform:uppercase;letter-spacing:.12em;font-size:var(--fs-small);color:var(--muted);margin:0 0 8px}
.header{padding:16px 0;border-bottom:1px solid var(--border)}
.header__in{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.header--logo-center .header__in{justify-content:center;flex-direction:column}
.logo{font-family:var(--font-heading);font-size:var(--fs-h3);font-weight:600;color:var(--heading);text-decoration:none}
.header nav,.footer nav{display:flex;gap:20px;flex-wrap:wrap}.header nav a,.footer nav a{color:var(--text);text-decoration:none;font-size:var(--fs-small)}
.hero__in{display:grid;gap:32px;align-items:center}
.hero__img{width:100%;border-radius:var(--r-image);object-fit:cover}
.hero--centered-text .hero__in{text-align:center;justify-items:center}
.pgrid__list{list-style:none;margin:32px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,1fr);gap:var(--grid-gap)}
.card{text-align:center}.card img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:var(--r-image);background:var(--surface)}
.price{margin:0;font-weight:600}.price s{margin-left:8px;color:var(--muted);font-weight:400}.price .sale{color:var(--sale)}
.iwt__in{display:grid;gap:32px;align-items:center}.iwt__in img{width:100%;border-radius:var(--r-image)}
.footer{text-align:center;padding:48px 0}.footer nav{justify-content:center;margin-bottom:16px}.footer p{margin:0;color:var(--muted);font-size:var(--fs-small)}
@media(min-width:900px){
.hero--split .hero__in{grid-template-columns:1.1fr .9fr}
.pgrid__list{grid-template-columns:repeat(4,1fr)}.pgrid--grid-large .pgrid__list{grid-template-columns:repeat(3,1fr)}
.iwt__in{grid-template-columns:1fr 1fr}.iwt--image-right .iwt__in img{order:2}
h1{max-width:14ch}
}`;
