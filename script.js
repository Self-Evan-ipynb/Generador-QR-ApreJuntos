document.addEventListener('DOMContentLoaded', function () {

    // --- Elementos del DOM ---
    const textInput = document.getElementById('text-input');
    const generateBtn = document.getElementById('generate-btn');
    const downloadBtn = document.getElementById('download-btn');
    const qrContainer = document.getElementById('qr-container');
    const filenameInput = document.getElementById('filename-input');

    // Controles de personalización
    const fgColorInput = document.getElementById('fg-color');
    const bgColorInput = document.getElementById('bg-color');
    const dotStyleSelect = document.getElementById('dot-style');
    const cornerStyleSelect = document.getElementById('corner-style');

    // --- Instancia del QR ---
    let qrCode = new QRCodeStyling({
        width: 280,
        height: 280,
        data: "ApreJuntos - Esperando tu texto...",
        dotsOptions: {
            color: "#1a2b4c",
            type: "rounded"
        },
        backgroundOptions: {
            color: "#eaf0f6"
        },
        cornersOptions: {
            type: "rounded"
        },
        imageOptions: {
            crossOrigin: "anonymous",
            margin: 5
        }
    });

    qrCode.append(qrContainer);

    // --- Variable para saber si el QR ya fue generado ---
    let qrGenerated = false;

    // --- Función para validar el nombre del archivo ---
    function isValidFilename(name) {
        // Permite letras, números, guiones, guiones bajos, puntos y espacios.
        // No permite caracteres especiales como / \ : * ? " < > |
        const regex = /^[a-zA-Z0-9\-_. ]+$/;
        return name.trim().length > 0 && regex.test(name.trim());
    }

    // --- Función para actualizar el estado del botón de descarga ---
    function updateDownloadButton() {
        // El botón solo es habilitable si:
        // 1) El QR ha sido generado (qrGenerated === true)
        // 2) El nombre es válido
        const name = filenameInput.value;
        const valid = isValidFilename(name);
        if (qrGenerated && valid) {
            downloadBtn.disabled = false;
        } else {
            downloadBtn.disabled = true;
        }
    }

    // --- Función para actualizar el QR ---
    function updateQR() {
        const text = textInput.value.trim() || "ApreJuntos - Esperando tu texto...";
        const fgColor = fgColorInput.value;
        const bgColor = bgColorInput.value;
        const dotType = dotStyleSelect.value;
        const cornerType = cornerStyleSelect.value;

        qrCode.update({
            data: text,
            dotsOptions: {
                color: fgColor,
                type: dotType
            },
            backgroundOptions: {
                color: bgColor
            },
            cornersOptions: {
                type: cornerType
            }
        });

        // Marcar como generado y mostrar botón
        qrGenerated = true;
        downloadBtn.style.display = 'inline-block';
        updateDownloadButton(); // evaluar si se habilita según nombre actual
    }

    // --- Evento del botón "Generar QR" ---
    generateBtn.addEventListener('click', updateQR);

    // --- Evento para descargar con el nombre del campo ---
    downloadBtn.addEventListener('click', function () {
        if (downloadBtn.disabled) return; // seguridad extra
        const name = filenameInput.value.trim();
        // Ya sabemos que es válido por la validación, pero por si acaso:
        if (isValidFilename(name)) {
            qrCode.download({
                name: name,
                extension: "png"
            });
        } else {
            alert('El nombre no es válido. Solo se permiten letras, números, -, _, . y espacios.');
        }
    });

    // --- Evento para validar el nombre en tiempo real ---
    filenameInput.addEventListener('input', function () {
        updateDownloadButton();
    });

    // --- Permitir generar con "Enter" ---
    textInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            generateBtn.click();
        }
    });

    // --- (Opcional) Si quieres actualización automática al cambiar colores, descomenta:
    
    [fgColorInput, bgColorInput, dotStyleSelect, cornerStyleSelect].forEach(el => {
        el.addEventListener('change', updateQR);
    });
    

    console.log('✅ Generador QR ApreJuntos listo!');
});