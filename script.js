
// ======================================
// CONFIGURAÇÕES
// ======================================

const MEU_WHATSAPP = "5599985289172";

// ======================================
// ELEMENTOS
// ======================================

const intro = document.getElementById("intro");
const contract = document.getElementById("contract");
const certificateScreen = document.getElementById("certificateScreen");

const enterButton = document.getElementById("enterButton");
const signButton = document.getElementById("signButton");

const fullNameInput = document.getElementById("fullName");
const acceptTerms = document.getElementById("acceptTerms");
const customClausesInput = document.getElementById("customClauses");
const formError = document.getElementById("formError");

const certificateName = document.getElementById("certificateName");
const certificateDate = document.getElementById("certificateDate");
const certificateClauses = document.getElementById("certificateClauses");
const certificateExtra = document.getElementById("certificateExtra");

const whatsappButton = document.getElementById("whatsappButton");
const confirmSentButton = document.getElementById("confirmSentButton");
const whatsappStatus = document.getElementById("whatsappStatus");

const shareSection = document.getElementById("shareSection");
const shareButton = document.getElementById("shareButton");
const downloadButton = document.getElementById("downloadButton");

// Dados da assinatura
let signerName = "";
let signerClauses = "";
let signedAt = null;
let whatsappOpened = false;
let whatsappConfirmed = false;


// ======================================
// NAVEGAÇÃO
// ======================================

enterButton.addEventListener("click", () => {
  intro.classList.add("hidden");
  contract.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// ======================================
// ASSINAR CONTRATO
// ======================================

signButton.addEventListener("click", () => {
  signerName = fullNameInput.value.trim();
  signerClauses = customClausesInput.value.trim();

  if (!signerName) {
    formError.textContent = "Por favor, informe seu nome completo.";
    fullNameInput.focus();
    return;
  }

  if (!acceptTerms.checked) {
    formError.textContent = "Você precisa aceitar os termos para assinar o contrato.";
    return;
  }

  formError.textContent = "";

  signedAt = new Date();

  showCertificate();

  contract.classList.add("hidden");
  certificateScreen.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// ======================================
// MOSTRAR CERTIFICADO
// ======================================

function showCertificate() {
  certificateName.textContent = signerName;

  certificateDate.textContent = signedAt.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });

  if (signerClauses) {
    certificateExtra.classList.remove("hidden");
    certificateClauses.textContent = signerClauses;
  } else {
    certificateExtra.classList.add("hidden");
  }
}


// ======================================
// MENSAGEM DO WHATSAPP
// ======================================

function createWhatsAppMessage() {
  const dateText = signedAt.toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  });

  let message = `Olá, Maya! Vim oficialmente comunicar que assinei o Contrato de Amizade. 

Nome da contratada: ${signerName}
Data da assinatura: ${dateText}

Declaro que li e aceitei os termos do contrato. Agora sou oficialmente responsável por aturar a Maya.`;

  if (signerClauses) {
    message += `

Minhas cláusulas adicionais:
${signerClauses}`;
  }

  message += `

Contrato devidamente formalizado. Favor arquivar este documento no departamento de amizades.`;

  return message;
}


// ======================================
// ABRIR WHATSAPP
// ======================================

whatsappButton.addEventListener("click", () => {
  const message = createWhatsAppMessage();

  const whatsappURL =
    `https://wa.me/${MEU_WHATSAPP}?text=${encodeURIComponent(message)}`;

  // Abre o WhatsApp em uma nova aba.
  window.open(whatsappURL, "_blank");

  whatsappOpened = true;

  confirmSentButton.classList.remove("hidden");

  whatsappStatus.textContent =
    "Depois de enviar a mensagem pelo WhatsApp, volte aqui e confirme o envio.";
});


// ======================================
// CONFIRMAÇÃO MANUAL DO ENVIO
// ======================================

confirmSentButton.addEventListener("click", () => {
  if (!whatsappOpened) {
    whatsappStatus.textContent =
      "Primeiro, abra o WhatsApp pelo botão acima.";
    return;
  }

  whatsappConfirmed = true;

  whatsappStatus.textContent =
    "Confirmação registrada. O certificado está liberado!";

  confirmSentButton.textContent = "ENVIO CONFIRMADO ✓";
  confirmSentButton.disabled = true;

  confirmSentButton.style.opacity = "0.6";
  confirmSentButton.style.cursor = "default";

  shareSection.classList.remove("hidden");

  shareSection.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});


// ======================================
// GERAR IMAGEM DO CERTIFICADO
// ======================================

async function generateCertificateImage() {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = 1080;
  canvas.height = 1920;

  const width = canvas.width;
  const height = canvas.height;

  // Fundo
  ctx.fillStyle = "#f8f5ee";
  ctx.fillRect(0, 0, width, height);

  // Moldura externa
  ctx.strokeStyle = "#c8bdac";
  ctx.lineWidth = 3;
  ctx.strokeRect(45, 45, width - 90, height - 90);

  // Moldura interna
  ctx.lineWidth = 1;
  ctx.strokeRect(65, 65, width - 130, height - 130);

  // Marca
  ctx.fillStyle = "#211f1c";
  ctx.textAlign = "left";
  ctx.font = "bold 48px 'Playfair Display', serif";
  ctx.fillText("MAYA", 110, 160);

  ctx.fillStyle = "#777168";
  ctx.textAlign = "right";
  ctx.font = "bold 19px 'DM Sans', sans-serif";
  ctx.fillText("REGISTRO Nº 001", 970, 155);

  // Selo
  ctx.beginPath();
  ctx.arc(540, 410, 72, 0, Math.PI * 2);
  ctx.strokeStyle = "#a52d2d";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(540, 410, 62, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#a52d2d";
  ctx.textAlign = "center";
  ctx.font = "55px 'Playfair Display', serif";
  ctx.fillText("M.", 540, 430);

  // Título
  ctx.fillStyle = "#a52d2d";
  ctx.font = "bold 23px 'DM Sans', sans-serif";
  ctx.fillText("CERTIFICADO OFICIAL", 540, 580);

  ctx.fillStyle = "#211f1c";
  ctx.font = "65px 'Playfair Display', serif";
  ctx.fillText("Amizade", 540, 690);

  ctx.fillStyle = "#a52d2d";
  ctx.fillText("Formalizada", 540, 770);

  // Texto introdutório
  ctx.fillStyle = "#625d54";
  ctx.font = "27px 'DM Sans', sans-serif";
  ctx.fillText("Certificamos que", 540, 890);

  // Nome
  ctx.fillStyle = "#211f1c";
  ctx.font = "bold 42px 'Playfair Display', serif";

  const nameLines = wrapText(
    ctx,
    signerName,
    800
  );

  let nameY = 970;

  nameLines.slice(0, 2).forEach(line => {
    ctx.fillText(line, 540, nameY);
    nameY += 58;
  });

  ctx.strokeStyle = "#d5cec1";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(190, nameY + 5);
  ctx.lineTo(890, nameY + 5);
  ctx.stroke();

  // Descrição
  ctx.fillStyle = "#625d54";
  ctx.font = "25px 'DM Sans', sans-serif";

  const description =
    "aceitou oficialmente os termos e condições do Contrato de Amizade, tornando-se responsável por aturar a Maya por prazo indeterminado.";

  const descriptionLines = wrapText(ctx, description, 780);

  let descriptionY = nameY + 85;

  descriptionLines.slice(0, 4).forEach(line => {
    ctx.fillText(line, 540, descriptionY);
    descriptionY += 43;
  });

  // Cláusulas adicionais
  if (signerClauses) {
    const boxY = Math.max(descriptionY + 50, 1330);

    ctx.fillStyle = "#eee9df";
    ctx.fillRect(130, boxY, 820, 210);

    ctx.strokeStyle = "#d5cec1";
    ctx.lineWidth = 2;
    ctx.strokeRect(130, boxY, 820, 210);

    ctx.fillStyle = "#a52d2d";
    ctx.font = "bold 19px 'DM Sans', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("CLÁUSULAS ADICIONAIS", 165, boxY + 42);

    ctx.fillStyle = "#514d46";
    ctx.font = "21px 'DM Sans', sans-serif";

    const clauseLines = wrapText(ctx, signerClauses, 740);

    let clauseY = boxY + 85;

    clauseLines.slice(0, 4).forEach(line => {
      ctx.fillText(line, 165, clauseY);
      clauseY += 30;
    });
  }

  // Data
  const dateText = signedAt.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });

  ctx.textAlign = "left";
  ctx.fillStyle = "#777168";
  ctx.font = "bold 18px 'DM Sans', sans-serif";
  ctx.fillText("DATA DE ASSINATURA", 140, 1650);

  ctx.fillStyle = "#211f1c";
  ctx.font = "25px 'DM Sans', sans-serif";
  ctx.fillText(dateText, 140, 1695);

  // Carimbo
  ctx.save();
  ctx.translate(810, 1650);
  ctx.rotate(-0.08);

  ctx.strokeStyle = "#a52d2d";
  ctx.lineWidth = 3;
  ctx.strokeRect(-105, -45, 210, 90);

  ctx.fillStyle = "#a52d2d";
  ctx.textAlign = "center";
  ctx.font = "bold 20px 'DM Sans', sans-serif";
  ctx.fillText("OFICIALMENTE", 0, -5);
  ctx.fillText("APROVADO", 0, 25);

  ctx.restore();

  // Rodapé
  ctx.strokeStyle = "#d5cec1";
  ctx.beginPath();
  ctx.moveTo(130, 1770);
  ctx.lineTo(950, 1770);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#777168";
  ctx.font = "bold 17px 'DM Sans', sans-serif";
  ctx.fillText("MAYA — DEPARTAMENTO DE AMIZADES", 540, 1810);

  ctx.fillStyle = "#a52d2d";
  ctx.font = "bold 18px 'DM Sans', sans-serif";
  ctx.fillText(
    "ASSINEI. AGORA SOU OFICIALMENTE RESPONSÁVEL POR ATURAR A MAYA.",
    540,
    1850
  );

  return new Promise(resolve => {
    canvas.toBlob(blob => {
      resolve(blob);
    }, "image/png");
  });
}


// ======================================
// QUEBRAR TEXTO EM LINHAS
// ======================================

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];

  let currentLine = "";

  words.forEach(word => {
    const testLine = currentLine
      ? `${currentLine} ${word}`
      : word;

    const width = ctx.measureText(testLine).width;

    if (width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  });

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}


// ======================================
// BAIXAR CERTIFICADO
// ======================================

downloadButton.addEventListener("click", async () => {
  if (!whatsappConfirmed) return;

  downloadButton.disabled = true;
  downloadButton.textContent = "PREPARANDO IMAGEM...";

  try {
    const blob = await generateCertificateImage();

    if (!blob) {
      throw new Error("Não foi possível gerar a imagem.");
    }

    const imageURL = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = imageURL;
    link.download = "certificado-amizade-maya.png";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(imageURL), 1000);

  } catch (error) {
    alert("Não foi possível salvar a imagem. Tente novamente.");
    console.error(error);

  } finally {
    downloadButton.disabled = false;
    downloadButton.textContent = "SALVAR IMAGEM NO CELULAR";
  }
});


// ======================================
// COMPARTILHAR CERTIFICADO
// ======================================

shareButton.addEventListener("click", async () => {
  if (!whatsappConfirmed) return;

  shareButton.disabled = true;
  shareButton.textContent = "PREPARANDO...";

  try {
    const blob = await generateCertificateImage();

    if (!blob) {
      throw new Error("Não foi possível gerar a imagem.");
    }

    const file = new File(
      [blob],
      "certificado-amizade-maya.png",
      { type: "image/png" }
    );

    // Compartilhamento nativo, quando disponível.
    if (
      navigator.canShare &&
      navigator.canShare({ files: [file] }) &&
      navigator.share
    ) {
      await navigator.share({
        title: "Meu certificado de amizade",
        text: "Contrato de amizade oficialmente assinado!",
        files: [file]
      });

    } else {
      // Se o compartilhamento não estiver disponível,
      // o usuário poderá salvar a imagem.
      const imageURL = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = imageURL;
      link.download = "certificado-amizade-maya.png";

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(imageURL), 1000);

      alert(
        "O compartilhamento não está disponível neste navegador. A imagem do certificado foi baixada para você compartilhar manualmente."
      );
    }

  } catch (error) {
    if (error.name !== "AbortError") {
      console.error(error);
      alert("Não foi possível compartilhar o certificado. Tente salvar a imagem.");
    }

  } finally {
    shareButton.disabled = false;
    shareButton.textContent = "COMPARTILHAR CERTIFICADO";
  }
});
