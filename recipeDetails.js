const sec02 = document.querySelector("#sec02")

let recipe = {}

const anchor = location.search //?rID=x&title=y
const searchParameters = new URLSearchParams(anchor) // key = value
const rID = searchParameters.get("rID")
//To change the title of the document
const newTitle = searchParameters.get("title")
document.title = newTitle
//Now I have the recipe ID

//To display the details of the recipe
function displayReceipe(){
    sec02.innerHTML = ` <div class="card p-5 w-100 shadow ">
            <h2 class="mt-2 text-center">${recipe.title}</h2>
            <div class="card-body row">
                <div class="d-flex align-items-center col-lg-6">
                    <img src="${recipe.image_url}" alt="" class="rounded-2 shadow-lg w-100">
                </div>
                <div class="col-lg-6 p-md-5 pt-5">
                    <p class="card-text">The Publisher: </p>
                    <p><a target="_blank" class="my-2 link-success" href="${recipe.source_url}">${recipe.publisher}</a></p>
                    <p class="card-text mb-2">The Recipe:</p>
                    <ol class="list-group list-group-flush"> ${recipe.ingredients.map((ele, index) => `<li class="list-group-item mb-3">${index + 1}) ${ele}</li>`).join(" ")}</ol>
                </div>
                <div class="d-grid d-md-flex justify-content-md-end">
                    <button onclick="goBack()" type="button" class="btn btn-outline-success btn-lg">Go Back</button>
                </div>
            </div>
        </div>`
}

async function fetchRecipe() {
    let response = await fetch(`https://forkify-api.herokuapp.com/api/get?rId=${rID}`)
    let data = await response.json()
    recipe = data.recipe 
    displayReceipe() 
}

function goBack(){
    //redirect the user to first page agin
    location.assign("index.html")
}

//To excute the function
fetchRecipe()

