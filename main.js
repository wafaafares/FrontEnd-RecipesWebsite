//DOM ACCESS
const searchInput = document.querySelector("#searchInput")
const sec01 = document.querySelector("#sec01")
const receipeBlock = document.querySelector('#receipeBlock')
//recipesArray an array to hold all the recipes for the entered ingrident
let recipesArray = []
//SeesionStorage is used so when we go back to the index.html the recipes are still displayed
//Checking is sessionStorage is empty or not
if(sessionStorage.getItem("recipesArray") != null){
    console.log("Hello ss not empty")
    //Restore the recipesArray
    recipesArray = JSON.parse(sessionStorage.getItem("recipesArray"))
    displayReceipes()
}
    

//To display all the recipes
function displayReceipes() {
    let cartoona = ``
    for (let i = 0; i < recipesArray.length; i++) {
        cartoona += `<div class="col-md-4 col-sm-6">
                <div onclick="choosenCard(${i})" class="card shadow h-100 border-0" style="  background-color: rgb(146, 186, 138) ">
                    <div class="card-body">
                        <img src="${recipesArray[i].image_url}" alt="" class="card-img-top rounded-2 w-100 mb-4">
                        <h4 class="card-title">${recipesArray[i].title}</h4>
                        <p class="card-text text-muted">${recipesArray[i].publisher}</p>
                    </div>
                </div>
            </div>
                    `
    }
    receipeBlock.innerHTML = cartoona
    //To clear the input once the recipes are displayed
    searchInput.value = ""
}

async function search(receipe) {
    //try-catch so if there was an error when fetching the response from the server we handle it 
    try{
        //If the fail was in network fetch will automatically jump to catch
        let response = await fetch(`https://forkify-api.herokuapp.com/api/search?q=${receipe}`)
        //We check the response status 
        //Here we threw a manual error because if server responded with a bad HTTP stutas fitch will resolve it
        //and not jump to catch like(404 not found, 500 server error)
        if(!response.ok)
            throw new Error(response.status)
        let data = await response.json()
        recipesArray = data.recipes
        //Store the reipes in session storage so when comoing back to 
        sessionStorage.setItem("recipesArray", JSON.stringify(recipesArray))

        displayReceipes()
    }catch(error){
        //Display an alert message for the user
        document.querySelector('#receipeBlock').innerHTML = `<div class="container"><div class="alert alert-danger d-flex align-items-center " role="alert">
            <i class="fa-solid fa-triangle-exclamation fs-3 me-3"></i>
            <div>
                Couldn't find recipe with that ingredient. Please visit <a target="_blank" href="http://forkify-api.herokuapp.com/phrases.html" class="link-dark">http://forkify-api.herokuapp.com/phrases.html</a> for all available search queries
            </div>
        </div></div>`
        //clear the input so user can search again
        searchInput.value = ""
    }
    document.querySelector(".loader").classList.replace("d-block", "d-none")
}
  
searchInput.addEventListener("keydown", function (e) {
    if(e.key == "Enter"){
        receipeBlock.innerHTML = ""
        //Display the load icon until the search function return 
        document.querySelector(".loader").classList.replace("d-none", "d-block")
        //Pass the value of the searchInput the user entered
        search(e.target.value)
        searchInput.value = ""
    }
})

//Will be excuted when user click on any card(Recipe to display its details)
function choosenCard(i) {
    //Save the 
    //Redirect the user to details page and pass the rID and the recipe title as query strings 
    location.assign(`recipeDetails.html?rID=${recipesArray[i].recipe_id}&title=${recipesArray[i].title}`) 
}

window.addEventListener("pageshow", (e) => { searchInput.value = "" })