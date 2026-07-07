// const BASE_URL = "http://localhost:8080/api/todo";
//
// $(document).ready(function () {
//     loadAllTodos();
// });
//
// //====================== SAVE ======================
//
// function saveTodo() {
//
//     let todo = {
//         title: $("#title").val(),
//         description: $("#description").val(),
//         completed: $("#completed").val() === "true"
//     };
//
//     $.ajax({
//         url: BASE_URL,
//         method: "POST",
//         contentType: "application/json",
//         data: JSON.stringify(todo),
//
//         success: function () {
//             alert("Todo Saved Successfully!");
//
//             $("#todoForm")[0].reset();
//             loadAllTodos();
//         },
//
//         error: function () {
//             alert("Save Failed!");
//         }
//     });
//
// }
//
// //====================== LOAD ======================
//
// function loadAllTodos() {
//
//     $.ajax({
//
//         url: BASE_URL,
//         method: "GET",
//
//         success: function (res) {
//
//             $("#dataTable").empty();
//
//             $.each(res, function (index, todo) {
//
//                 let status = todo.completed ? "Completed" : "Pending";
//
//                 let row = `
//                     <tr onclick="setDataToForm(
//                         ${todo.id},
//                         '${todo.title}',
//                         '${todo.description}',
//                         ${todo.completed}
//                     )">
//
//                         <td>${todo.id}</td>
//                         <td>${todo.title}</td>
//                         <td>${todo.description}</td>
//                         <td>${status}</td>
//
//                     </tr>
//                 `;
//
//                 $("#dataTable").append(row);
//
//             });
//
//         },
//
//         error: function () {
//             alert("Cannot Load Todos");
//         }
//
//     });
//
// }
//
// //====================== UPDATE ======================
//
// function updateTodo() {
//
//     let todo = {
//
//         id: $("#id").val(),
//         title: $("#title").val(),
//         description: $("#description").val(),
//         completed: $("#completed").val() === "true"
//
//     };
//
//     $.ajax({
//
//         url: BASE_URL,
//         method: "PUT",
//         contentType: "application/json",
//         data: JSON.stringify(todo),
//
//         success: function () {
//
//             alert("Todo Updated!");
//
//             $("#todoForm")[0].reset();
//             loadAllTodos();
//
//         },
//
//         error: function () {
//
//             alert("Update Failed!");
//
//         }
//
//     });
//
// }
//
// //====================== DELETE ======================
//
// function deleteTodo() {
//
//     let id = $("#id").val();
//
//     if (id === "") {
//         alert("Select a Todo First");
//         return;
//     }
//
//     $.ajax({
//
//         url: BASE_URL + "/" + id,
//         method: "DELETE",
//
//         success: function () {
//
//             alert("Todo Deleted!");
//
//             $("#todoForm")[0].reset();
//             loadAllTodos();
//
//         },
//
//         error: function () {
//
//             alert("Delete Failed!");
//
//         }
//
//     });
//
// }
//
// //====================== SET FORM ======================
//
// function setDataToForm(id, title, description, completed) {
//
//     $("#id").val(id);
//     $("#title").val(title);
//     $("#description").val(description);
//     $("#completed").val(completed.toString());
//
// }


const BASE_URL = "http://localhost:8080/api/todo";

$(document).ready(function () {
    loadAllTodos();
});

//====================== GET TOKEN ======================
function getToken() {
    return localStorage.getItem("token");
}

//====================== AUTH HEADER ======================
function getAuthHeader() {

    let token = localStorage.getItem("jwtToken");

    if (!token) {
        console.log("NO TOKEN FOUND");
        return {};
    }

    return {
        "Authorization": "Bearer " + token
    };
}

//====================== SAVE ======================

function saveTodo() {

    let todo = {
        title: $("#title").val(),
        description: $("#description").val(),
        completed: $("#completed").val() === "true"
    };

    $.ajax({
        url: BASE_URL,
        method: "POST",
        contentType: "application/json",
        headers: getAuthHeader(),
        data: JSON.stringify(todo),

        success: function () {
            alert("Todo Saved Successfully!");
            $("#todoForm")[0].reset();
            loadAllTodos();
        },

        error: function (xhr) {
            console.log(xhr);
            alert("Save Failed! Unauthorized or Token Invalid");
        }
    });
}

//====================== LOAD ======================

function loadAllTodos() {

    $.ajax({

        url: BASE_URL,
        method: "GET",
        headers: getAuthHeader(),

        success: function (res) {

            $("#dataTable").empty();

            $.each(res, function (index, todo) {

                let status = todo.completed ? "Completed" : "Pending";

                let row = `
                    <tr onclick="setDataToForm(
                        ${todo.id},
                        '${todo.title}',
                        '${todo.description}',
                        ${todo.completed}
                    )">

                        <td>${todo.id}</td>
                        <td>${todo.title}</td>
                        <td>${todo.description}</td>
                        <td>${status}</td>

                    </tr>
                `;

                $("#dataTable").append(row);
            });

        },

        error: function (xhr) {
            console.log(xhr);
            alert("Cannot Load Todos (Unauthorized)");
        }

    });
}

//====================== UPDATE ======================

function updateTodo() {

    let todo = {
        id: $("#id").val(),
        title: $("#title").val(),
        description: $("#description").val(),
        completed: $("#completed").val() === "true"
    };

    $.ajax({

        url: BASE_URL,
        method: "PUT",
        contentType: "application/json",
        headers: getAuthHeader(),
        data: JSON.stringify(todo),

        success: function () {

            alert("Todo Updated!");
            $("#todoForm")[0].reset();
            loadAllTodos();

        },

        error: function (xhr) {
            console.log(xhr);
            alert("Update Failed! Unauthorized");
        }

    });
}

//====================== DELETE ======================

function deleteTodo() {

    let id = $("#id").val();

    if (id === "") {
        alert("Select a Todo First");
        return;
    }

    $.ajax({

        url: BASE_URL + "/" + id,
        method: "DELETE",
        headers: getAuthHeader(),

        success: function () {

            alert("Todo Deleted!");
            $("#todoForm")[0].reset();
            loadAllTodos();

        },

        error: function (xhr) {
            console.log(xhr);
            alert("Delete Failed! Unauthorized");
        }

    });
}

//====================== SET FORM ======================

function setDataToForm(id, title, description, completed) {

    $("#id").val(id);
    $("#title").val(title);
    $("#description").val(description);
    $("#completed").val(completed.toString());

}