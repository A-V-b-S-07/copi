document.getElementById("fileInput").addEventListener("change", function(event) {
    const file = event.target.files[0];
    if (file) {
        const fileList = document.getElementById("fileList");

        // Criar link temporário para abrir o arquivo
        const fileURL = URL.createObjectURL(file);

        // Criar novo elemento para o arquivo adicionado
        const fileCard = document.createElement("div");
        fileCard.classList.add("card", "file-card");

        // Nome do arquivo
        const fileName = document.createElement("span");
        fileName.textContent = file.name;

        // Data atual
        const fileDate = document.createElement("span");
        const today = new Date();
        fileDate.textContent = today.toLocaleDateString("pt-BR");

        fileCard.appendChild(fileName);
        fileCard.appendChild(fileDate);

        // Ao clicar, abrir o arquivo
        fileCard.addEventListener("click", () => {
            window.open(fileURL, "_blank");
        });

        // Adicionar na lista
        fileList.appendChild(fileCard);

        // Limpar input para permitir reenvio do mesmo arquivo
        event.target.value = "";
    }
});
