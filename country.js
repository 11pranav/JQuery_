$("#btn").click(function () {

    let data = $("#name").val();

    if (data != "") {//$.get() $.ajax() for fetch data $.post() sending data to server side 
        let api = `https://restcountries.com/v3.1/name/${data}`;
        $.get({

            url: api,
            success: function (response) {
                console.log(response);

                $.each(response, function (i, country) {

                    $(".row").append(`
                        <div class="col-xl-3 mb-4">
                            <img src="${country.flags.png}" class="img-fluid border" alt="Flag">
                            <h5>${country.name.common}</h5>
                        </div>
                    `);

                });
            }
        });
    }

});
