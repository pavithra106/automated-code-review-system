async function reviewCode() {

    const code = document.getElementById("code").value;

    document.getElementById("output").innerHTML =
        "<h3>Reviewing code...</h3>";

    try {

        const response = await fetch("/review", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ code })
        });

        if (!response.ok) {
            throw new Error("Server error: " + response.status);
        }

        const data = await response.json();

        document.getElementById("output").innerHTML =
            marked.parse(data.review);

    } catch (error) {

        console.error(error);

        document.getElementById("output").innerHTML =
            "<h3>Error reviewing code.</h3>";
    }
}