// Ambil semua kotak input borang dengan elemen progress bar
const fields = document.querySelectorAll(".form-field");
const progressBar = document.getElementById("formProgress");
const formMessage = document.getElementById("formMessage");

// Kira peratusan dengan update progress bar (25% untuk setiap kotak yang diisi)
function updateProgress() {
    let filled = 0;

    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filled++;
        }
    });

    let percentage = filled * 25;
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";

    // Tunjuk mesej bila semua 4 kotak dah siap isi (100%)
    if (percentage === 100) {
        formMessage.textContent = "Ready to submit!";
    } else {
        formMessage.textContent = "";
    }
}

// Kesan setiap kali pengguna menaip atau pilih aktiviti dalam borang
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Tunjuk alert maklumat coach bila butang Contact ditekan
document.getElementById("contactBtn").addEventListener("click", function () {
    alert("Contact Coach Amirul at: amirul.coach@kampusfit.edu.my");
});
