
/*
  CONFIGURAÇÃO
*/

const MEU_WHATSAPP = "5599985289172";


// ELEMENTOS
const intro = document.getElementById("intro");
const contract = document.getElementById("contract");
const certificateScreen = document.getElementById("certificateScreen");

const enterButton = document.getElementById("enterButton");
const signButton = document.getElementById("signButton");

const fullNameInput = document.getElementById("fullNameInput");
const acceptTerms = document.getElementById("acceptTerms");
const customClausesInput = document.getElementById("customClausesInput");

const formError = document.getElementById("formError");

const certificateName = document.getElementById("certificateName");
const certificateDate = document.getElementById("certificateDate");

const whatsappButton = document.getElementById("whatsappButton");
const confirmSentButton = document.getElementById("confirmSentButton");
const whatsappStatus = document.getElementById("whatsappStatus");

const shareSection = document.getElementById("shareSection");
const shareButton = document.getElementById("shareButton");
const downloadButton = document.getElementById("downloadButton");


// DADOS DA ASSINATURA
let signerName = "";
let signerClauses = "";
let signedAt = null;

let whatsappOpened = false;
let whatsappConfirmed = false;


// ENTRAR NO CONTRATO
enterButton.addEventListener("click", () => {
  intro.classList.add("hidden");
  contract.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// ASSINAR CONTRATO
signButton.addEventListener("click", () => {
  const name = fullNameInput.value.trim();

  if (!name) {
    formError.textContent =
      "Antes de continuar, informe seu nome completo.";

    fullNameInput.focus();
    return;
  }

  if (!acceptTerms.checked) {
    formError.textContent =
      "Você precisa aceitar os termos para assinar o contrato.";

    return;
  }

  formError.textContent = "";

  signerName = name;
  signerClauses = customClausesInput.value.trim();
  signedAt = new Date();

  showCertificate();

  contract.classList.add("hidden");
  certificateScreen.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// MOSTRAR CERTIFICADO
// As cláusulas adicionais NÃO aparecem no certificado.
function showCertificate() {
  certificateName.textContent = signerName;

  certificateDate.textContent = signedAt.toLocaleDateString(
    "pt-BR",
    {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }
  );
}


// MONTAR MENSAGEM DO WHATSAPP
// As cláusulas adicionais continuam sendo enviadas para a Maya.
function createWhatsAppMessage() {
  let message = `Olá, Maya! Vim confirmar oficialmente minha assinatura do Contrato de Amizade.

Nome: ${signerName}

Data da assinatura: ${signedAt.toLocaleString("pt-BR")}

Declaro que aceitei os termos e condições dessa amizade.`;

  if (signerClauses) {
    message += `

Cláusulas adicionais sugeridas:
${signerClauses}`;
  }

  message += `

Atenciosamente,
${signerName}`;

  return message;
}


// ABRIR WHATSAPP
whatsappButton.addEventListener("click", () => {
  const message = createWhatsAppMessage();

  const url =
    `https://wa.me/${MEU_WHATSAPP}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");

  whatsappOpened = true;

  whatsappStatus.textContent =
    "O WhatsApp foi aberto. Depois de enviar a mensagem, volte aqui para confirmar.";
});


// CONFIRMAR ENVIO
confirmSentButton.addEventListener("click", () => {
  if (!whatsappOpened) {
    whatsappStatus.textContent =
      "Primeiro, abra o WhatsApp pelo botão acima.";

    return;
  }

  whatsappConfirmed = true;

  whatsappStatus.textContent =
    "Confirmação registrada! Agora você pode compartilhar seu certificado.";

  shareSection.classList.remove("hidden");

  confirmSentButton.disabled = true;

  confirmSentButton.textContent = "ENVIO CONFIRMADO";
});


// QUEBRAR TEXTO NO CANVAS
function wrapText(
  context,
  text,
  x,
  y,
  maxWidth,
  lineHeight,
  maxLines = 4
) {
  const words = text.split(" ");

  let line = "";
  let lines = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";

    const width = context.measureText(testLine).width;

    if (width > maxWidth && i > 0) {
      context.fillText(line.trim(), x, y);

      line = words[i] + " ";
      y += lineHeight;
      lines++;

      if (lines >= maxLines) {
        return y;
      }
    } else {
      line = testLine;
    }
  }

  if (line.trim() && lines < maxLines) {
    context.fillText(line.trim(), x, y);
    y += lineHeight;
  }

  return y;
}


// GERAR IMAGEM DO CERTIFICADO
// Não desenha nem exibe cláusulas adicionais.
function generateCertificateImage() {
  const canvas = document.createElement("canvas");

  canvas.width = 1080;
  canvas.height = 1920;

  const ctx = canvas.getContext("2d");

  // FUNDO
  ctx.fillStyle = "#f4eee4";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // BORDA EXTERNA
  ctx.strokeStyle = "#9b2525";
  ctx.lineWidth = 8;
  ctx.strokeRect(55, 55, 970, 1810);

  // BORDA INTERNA
  ctx.strokeStyle = "#c9bda9";
  ctx.lineWidth = 2;
  ctx.strokeRect(78, 78, 924, 1764);

  // MARCA
  ctx.fillStyle = "#9b2525";
  ctx.textAlign = "center";
  ctx.font = "bold 38px Georgia";
  ctx.fillText("MAYA", 540, 190);

  ctx.fillStyle = "#6c6258";
  ctx.font = "22px Arial";
  ctx.fillText("DOCUMENTO OFICIAL DE AMIZADE", 540, 235);

  // SELO
  ctx.beginPath();
  ctx.arc(540, 440, 105, 0, Math.PI * 2);

  ctx.fillStyle = "#9b2525";
  ctx.fill();

  ctx.fillStyle = "#f4eee4";
  ctx.font = "bold 70px Georgia";
  ctx.fillText("M", 540, 465);

  ctx.font = "18px Arial";
  ctx.fillText("OFICIAL", 540, 505);

  // TÍTULO
  ctx.fillStyle = "#292621";
  ctx.font = "24px Arial";
  ctx.fillText("CERTIFICADO DE", 540, 650);

  ctx.fillStyle = "#9b2525";
  ctx.font = "bold 88px Georgia";
  ctx.fillText("Amizade", 540, 755);

  // DIVISÓRIA
  ctx.fillStyle = "#9b2525";
  ctx.fillRect(475, 805, 130, 3);

  // TEXTO
  ctx.fillStyle = "#6c6258";
  ctx.font = "26px Arial";
  ctx.fillText("Certificamos que", 540, 890);

  // NOME
  ctx.fillStyle = "#292621";
  ctx.font = "bold 46px Georgia";

  const nameY = wrapText(
    ctx,
    signerName,
    540,
    990,
    850,
    60,
    2
  );

  // DESCRIÇÃO
  ctx.fillStyle = "#6c6258";
  ctx.font = "25px Arial";

  const description =
    "aceitou oficialmente os termos e condições do Contrato de Amizade, tornando-se responsável por aturar a Maya e participar das situações aleatórias que poderão surgir durante esta parceria.";

  wrapText(
    ctx,
    description,
    540,
    Math.max(nameY + 55, 1110),
    790,
    42,
    4
  );

  // DATA
  ctx.fillStyle = "#786f64";
  ctx.font = "19px Arial";
  ctx.fillText("DATA DE FORMALIZAÇÃO", 540, 1510);

  ctx.fillStyle = "#292621";
  ctx.font = "30px Georgia";

  ctx.fillText(
    signedAt.toLocaleDateString("pt-BR"),
    540,
    1560
  );

  // ASSINATURA
  ctx.strokeStyle = "#292621";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(400, 1650);
  ctx.lineTo(680, 1650);
  ctx.stroke();

  ctx.fillStyle = "#292621";
  ctx.font = "bold 28px Georgia";
  ctx.fillText("MAYA", 540, 1695);

  ctx.fillStyle = "#786f64";
  ctx.font = "17px Arial";
  ctx.fillText("CONTRATANTE", 540, 1725);

  // FRASE FINAL
  ctx.fillStyle = "#9b2525";
  ctx.font = "bold 20px Arial";

  ctx.fillText(
    "ASSINEI. AGORA SOU OFICIALMENTE",
    540,
    1790
  );

  ctx.fillText(
    "RESPONSÁVEL POR ATURAR A MAYA.",
    540,
    1820
  );

  // RODAPÉ
  ctx.fillStyle = "#786f64";
  ctx.font = "15px Arial";

  ctx.fillText(
    "DOCUMENTO EXTRAOFICIALMENTE OFICIAL · MAYA © 2026",
    540,
    1850
  );

  return canvas;
}


// BAIXAR CERTIFICADO
downloadButton.addEventListener("click", () => {
  if (!whatsappConfirmed) {
    return;
  }

  const canvas = generateCertificateImage();

  const link = document.createElement("a");

  link.download = "certificado-amizade-maya.png";
  link.href = canvas.toDataURL("image/png");

  link.click();
});


// COMPARTILHAR CERTIFICADO
shareButton.addEventListener("click", async () => {
  if (!whatsappConfirmed) {
    return;
  }

  const canvas = generateCertificateImage();

  canvas.toBlob(async (blob) => {
    if (!blob) {
      alert("Não foi possível gerar o certificado.");
      return;
    }

    const file = new File(
      [blob],
      "certificado-amizade-maya.png",
      { type: "image/png" }
    );

    if (
      navigator.share &&
      navigator.canShare &&
      navigator.canShare({ files: [file] })
    ) {
      try {
        await navigator.share({
          files: [file],
          title: "Meu certificado de amizade",
          text: "Agora sou oficialmente responsável por aturar a Maya."
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          alert("Não foi possível compartilhar o certificado.");
        }
      }
    } else {
      const link = document.createElement("a");

      link.download = "certificado-amizade-maya.png";
      link.href = URL.createObjectURL(blob);

      link.click();

      URL.revokeObjectURL(link.href);
    }
  }, "image/png");
});
