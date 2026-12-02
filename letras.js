document.addEventListener("DOMContentLoaded", () => {
  const letras = [
`Ainda vou chegar a algum lugar
Onde nem em meus sonhos
Eu poderia imaginar

Quero alçar vôos maiores
Onde meus pés ainda não podem chegar
Minhas raizes não tem mais chão

Vivo um dia após o outro
Sem diferencia-los
Aonde poderia chegar vivendo assim

Me sinto adormecido
Como se estivesse em um sono sem fim
Querendo despertar mas sem forças

Para quebrar as amarras que me prendem
A rotina`,

`Carne e gordura descendo em mim
banquete podre sem ter fim
porcos riem dentro do estômago
cavam fundo, fazem morada

parasita cresce, rói minha paz
ferida aberta que nunca se refaz
úlcera grita, rasga por dentro
sangra por fora o que eu não aguento

me devora devagar
sem remorso, sem parar
sou abrigo da dor
meu próprio predador

peso morto na digestão
corrói a alma, prende a mão
não tem fuga, não tem saída
eu alimento o fim da vida`,

`Fígado inflado, apodrece em mim
veneno lento correndo sem fim
gosto amargo grudado na pele
eco vazio que nunca me esquece

Trilhos quebrados dentro da mente
perco o controle, sigo ausente
trem desgovernado rasga meu ser
despeja álcool até me perder

Expresso do álcool, me leva ao chão
corrói por dentro, sem salvação
perco o equilíbrio, a direção
sou só ruína na escuridão`,

`Algo pulsa entre meus pulmões
frio invade as minhas funções
líquido sobe, me afoga em mim
cada suspiro já soa o fim

peito fechado, range por dentro
engrenagens giram no sofrimento
pressão que aperta, me faz curvar
meu próprio corpo quer me esmagar

não consigo respirar
algo cresce sem parar
me comprime, me desfaz
dor que nunca vai embora mais

tubos drenam o que restou
mas o peso nunca cessou
preso em mim, sem reação
afundando na pressão`
  ];

  document.querySelectorAll(".track .copy")
    .forEach((track, i) => {
      if (!letras[i] || track.querySelector(".letra")) return;
      const painel = document.createElement("details");
      painel.className = "letra";
      painel.style.cssText = "margin-top:22px;border-top:1px solid #594237;padding:16px 0";
      const titulo = document.createElement("summary");
      titulo.textContent = "LER LETRA +";
      titulo.style.cssText = "cursor:pointer;color:#e99b67;font-weight:bold;letter-spacing:2px";
      const texto = document.createElement("div");
      texto.textContent = letras[i];
      texto.style.cssText = "white-space:pre-wrap;line-height:1.8;margin-top:20px;color:#ede6d8";
      painel.append(titulo, texto);
      track.append(painel);
    });
});
