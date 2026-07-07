function saveData() {

    let registerData = {
        name: $("#name").val(),
        contact: $("#contact").val(),
        address: $("#address").val(),
        email: $("#email").val(),
        role: $("#role").val(),
        password: $("#password").val()
    };

    $.ajax({
        url: "http://localhost:8080/api/v1/user/register",
        type: "POST",
        contentType: "application/json",
        data: JSON.stringify(registerData),

        success: function (response) {

            console.log(response);

            if (response.code === 201) {
                alert(response.message || "Registration successful!");
                window.location.href = "login.html";
            } else {
                alert(response.message || "Something went wrong!");
            }
        },

        error: function (xhr) {
            console.log(xhr);

            let msg = "Registration failed";

            if (xhr.responseJSON && xhr.responseJSON.message) {
                msg = xhr.responseJSON.message;
            }

            alert(msg);
        }
    });
}