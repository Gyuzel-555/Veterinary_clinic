function validateForm(event){
    event.preventDefault(); 
            
    let petName = document.getElementById('petName').value.trim();
    let petAge = document.getElementById('petAge').value;
    let ownerName = document.getElementById('ownerName').value.trim();
    let petType = document.getElementById('petType').value;
    let disease = document.getElementById('disease').value.trim();
    let phone = document.getElementById('phone').value.trim();  

    let errorBox = document.getElementById('error-box');
            
    let errors = [];

    if (petName === "") {
        errors.push("Введите имя питомца.");
    } else if (petName.length < 2) {
        errors.push("Имя питомца слишком короткое.");
    }

    if (petAge === "" || petAge < 0) {
        errors.push("Введите корректный возраст питомца.");
    } else if (petAge > 50) {
        errors.push("Возраст питомца не может быть больше 50 лет.");
    }

    if (ownerName === "") {
        errors.push("Введите ваше имя.");
    }

    if (petType === "") {
        errors.push("Выберите тип питомца из списка.");
    }

    if (disease === "") {
        errors.push("Опишите симптомы болезни.");
    } else if (disease.length < 5) {
        errors.push("Описание болезни слишком короткое (минимум 5 символов).");
    }

    let cleanPhone = phone.replace(/[^0-9]/g, ''); 
    if (phone === "") {
        errors.push("Введите номер телефона.");
    } else if (cleanPhone.length < 10) {
         errors.push("Номер телефона слишком короткий. Введите корректный номер.");
    }

    if (errors.length > 0) {
        errorBox.style.display = "block";
        errorBox.innerHTML = "<strong>Ошибка! Исправьте следующие поля:</strong> - " + errors.join(" - ");
                
        return false;
    } else {
        errorBox.style.display = "none"; 
        alert("Успех! Питомец " + petName + " записан на прием к ветеринару.\nВладелец: " + ownerName + "\nТелефон: " + phone);

        document.getElementById('vetForm').reset();
                
        return true; 
    }
}