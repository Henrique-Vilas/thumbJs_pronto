document.addEventListener("DOMContentLoaded", function () {
    const fileInput = document.getElementById("fileInput"); // Input de arquivo
    const browseButton = document.getElementById("arq"); // Botão "Browse"
    const cancelButton = document.getElementById("Cancelar"); // Botão "Cancelar"
    const dropArea = document.querySelector(".drop-area"); // Área de upload
    const uploadedImage = document.getElementById("uploadedImage"); // Imagem na thumbnail maior
    const thumbnailPreview = document.getElementById("thumbnailPreview"); // Div que contém a imagem maior

    // Quando o botão "Browse" for clicado, abre a janela de seleção de arquivo
    browseButton.addEventListener("click", function () {
        fileInput.click();
    });

    // Quando um arquivo for selecionado
    fileInput.addEventListener("change", function (event) {
        const file = event.target.files[0]; // Obtém o arquivo selecionado
        handleFile(file);
    });

    // Função para processar a imagem carregada
    function handleFile(file) {
        if (file && (file.type === "image/jpeg" || file.type === "image/png")) {
            const reader = new FileReader(); // Cria um leitor de arquivos

            reader.onload = function (e) {
                // Exibe a imagem maior abaixo do título
                uploadedImage.src = e.target.result;
                thumbnailPreview.style.display = "block";

                // Atualiza a área de upload com a miniatura da imagem
                dropArea.innerHTML = "";
                const img = document.createElement("img");
                img.src = e.target.result;
                img.style.maxWidth = "100%";
                img.style.maxHeight = "150px";
                img.style.objectFit = "contain";
                img.style.borderRadius = "10px";
                dropArea.appendChild(img);

                browseButton.style.display = "none"; // Esconde o botão "Browse"
            };

            reader.readAsDataURL(file); // Converte a imagem para URL Base64
        } else {
            alert("Formato inválido! Apenas arquivos JPEG e PNG são permitidos.");
        }
    }

    // Função para evitar o comportamento padrão do navegador
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    // Adiciona os eventos de arrastar e soltar na área de upload
    ["dragenter", "dragover", "dragleave", "drop"].forEach(eventName => {
        dropArea.addEventListener(eventName, preventDefaults, false);
    });

    // Adiciona efeito visual quando a imagem está sendo arrastada sobre a área
    ["dragenter", "dragover"].forEach(eventName => {
        dropArea.addEventListener(eventName, () => dropArea.classList.add("highlight"), false);
    });

    // Remove o efeito visual quando a imagem sai da área
    ["dragleave", "drop"].forEach(eventName => {
        dropArea.addEventListener(eventName, () => dropArea.classList.remove("highlight"), false);
    });

    // Evento para processar a imagem quando ela for solta
    dropArea.addEventListener("drop", function (event) {
        const files = event.dataTransfer.files; // Obtém os arquivos arrastados
        if (files.length > 0) {
            handleFile(files[0]); // Processa apenas o primeiro arquivo
        }
    });

    // Quando o botão "Cancelar" for clicado
    cancelButton.addEventListener("click", function () {
        fileInput.value = ""; // Reseta o input de arquivo
        dropArea.innerHTML = "<h3>Drop file or browse</h3><p>Format: .jpeg ou .png & Max file size: 2 MB</p>"; // Volta o texto padrão
        browseButton.style.display = "block"; // Reexibe o botão "Browse"
        thumbnailPreview.style.display = "none"; // Esconde a imagem maior
    });
});
