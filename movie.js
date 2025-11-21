$("#btn").click(function () {

    let data = $("#name").val();

    if (data != "") {//$.get() $.ajax() for fetch data $.post() sending data to server side 
        let api = `https://api.themoviedb.org/3/search/movie?api_key=f6866ecb64af726c47ad422d7b08e283
&language=en-US&query=${data}&page=1`;
        $.ajax({
            type: "get",
            url: api,
            success: function (response) {
                console.log(response);

                $.each(response.results, function (i, value) {
                    console.log(value);
                    console.log(value.original_title, value.poster_path);
                    $(".row").append(`
                        <div class=col-xl-3>
                        <img src="https://image.tmdb.org/t/p/w500${value.poster_path}"  class="img-fluid" alt="Image Not Found">
                        <p>${value.original_title}</p>
                        </div>
                        `);


                });
            }
        });
    }

});
