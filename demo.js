$("#btn").click(function () {

    let data = $("#name").val();

    if (data != "") {

        let api = `https://api.themoviedb.org/3/search/movie?api_key=${Api_key}&query=${data}`;

        $.get({
            url: api,
            success: function (response) {

                console.log(response);

                $(".row").html(""); // clear previous results

                $.each(response.results, function (i, value) {

                    let poster = value.poster_path
                        ? `https://image.tmdb.org/t/p/w500${value.poster_path}`
                        : "no-image.png"; // fallback image

                    $(".row").append(`
                        <div class="col-xl-3 mb-4">
                            <img src="${poster}" class="img-fluid rounded shadow" alt="Movie Poster">
                            <p>${value.title}</p>
                        </div>
                    `);

                });
            }
        });
    }
});
