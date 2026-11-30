const divMain = document.getElementById("rubiks");

const CONFIG = {
    "0" : {
        "title" : "OLL",
        "filters" : ["All Corner Oriented", "Awkward Shapes", "C Shapes", "Dot Cases", "Fish Shapes",
            "Knight Move Shapes", "L Shapes", "Lightning Shapes", "Line Shapes", "OCLL", "P Shapes", "Square Shapes",
            "T Shapes", "W Shapes"]
    },

    "1" : {
        "title" : "PLL",
        "filters" : ["Adjacent Swap", "Opposite Swap", "EPLL"]
    }
}

const FILTER_LIST = ["learned", "learning", "not learned"];


const FAMILIES = [
"OCLL", "T Shapes", "Square Shapes", "All Corner Oriented", "Lightning Shapes", "P Shapes", "C Shapes", "Fish Shapes",
"L Shapes", "W Shapes","Line Shapes",  "Knight Move Shapes", "Awkward Shapes", "Dot Cases"
]




async function readJson(path)
{
    const response = await fetch(path);
    return await response.json();
}


function count_move(algo)
{
    return algo.trim().split(/\s+/).length;
}




function showPopup(item, src_img)
{
    const popupBackground = document.getElementById("blockPopup");
    const h1Name = document.getElementById("popup_title");
    const pAlgo = document.getElementById("popup_algo");
    const imgAlgo = document.getElementById("popup_img");

    pAlgo.innerText = item.algo;
    pAlgo.className = "text-algo";
    imgAlgo.src = src_img;
    imgAlgo.title = item.name;
    imgAlgo.alt = item.name;

    popupBackground.classList.add("active");
    h1Name.innerText = item.name;
}


function hidePopup()
{
    const popupBackground = document.getElementById("blockPopup");
    popupBackground.classList.remove("active");
}


function createPopup()
{
    const divBlockPopup = document.createElement("div");
    const divPopup = document.createElement("div");

    divBlockPopup.id = "blockPopup";
    divPopup.id = "popup";


    const h1Name = document.createElement("h1");
    const pAlgo = document.createElement("p");
    const imgAlgo = document.createElement("img");

    h1Name.innerText = "Titre";
    h1Name.id = "popup_title";
    pAlgo.id = "popup_algo";
    imgAlgo.id = "popup_img";


    divPopup.appendChild(h1Name);
    divPopup.appendChild(imgAlgo);
    divPopup.appendChild(pAlgo);

    divBlockPopup.appendChild(divPopup);

    const divBody = document.querySelector("body");
    divBody.appendChild(divBlockPopup);


    divBlockPopup.addEventListener("click", (event) => {
        if (event.target === divBlockPopup)
        {
            hidePopup()
        }
    })
}




function filterItems(filterList, items)
{
    const listFilterState = [];
    for (const filter of filterList)
    {
        const btn_filter = document.getElementById(`btn_${filter}`);

        const objFilter = {
            "name" : filter.toLocaleLowerCase(),
            "state" : btn_filter.value
        };

        listFilterState.push(objFilter);
    }


    for (const item of items)
    {
        const divItem = document.getElementById(`divItem_${item.name}`);
        const filter = listFilterState.find(filter => filter.name === item.familly.toLocaleLowerCase());
        const state = listFilterState.find(filter => filter.name === item.state.toLocaleLowerCase());

    if ( (filter && filter.state === "false") || (state && state.state === "false") )
            divItem.classList.add("hide");

        else
            divItem.classList.remove("hide");

    }
}




function generateItems(parent, config)
{
    for (const item of config)
    {
        const divItem = document.createElement("div");
        const divHead = document.createElement("div");
        const divTitle = document.createElement("div");

        const h1Name = document.createElement("h1");
        const pState = document.createElement("p");
        const pAlgo = document.createElement("p");
        const pTips = document.createElement("p");
        const imgAlgo = document.createElement("img");
        
        
        divItem.className = "grid-item";
        divItem.id = `divItem_${item.name}`;
        divItem.pll = item.name;
        divHead.className = "item-head";
        divTitle.className = "item-title";
        
        h1Name.innerText = `${item.name} ${item.id}`;
        
        pState.innerText = item.state;
        pState.className = `text-state ${item.state}`;

        
        pAlgo.innerText = item.algo;
        pAlgo.className = "text-algo";

        pTips.innerText = item.tips || "";
        pTips.className = "text-tips";

        imgAlgo.src = `assets/images/rubiks/OLL/${item.id}.svg`;
        imgAlgo.title = item.name;
        imgAlgo.alt = item.name;
        
        
        divTitle.appendChild(h1Name);
        divTitle.appendChild(pState);

        divHead.appendChild(divTitle);
        divHead.appendChild(imgAlgo);

        divItem.appendChild(divHead);
        divItem.appendChild(pAlgo);
        divItem.appendChild(pTips);
        
        
        parent.appendChild(divItem);
        
        divItem.addEventListener("click", () => {
            showPopup(item, imgAlgo.src);
        });
    }
}



async function showContent()
{
    const config = CONFIG[0];
    const config_rubiks = await readJson("assets/config/oll_in_one_month.json");
    if (!config_rubiks)
    {
        window.location.href = "404.html";
        return;
    }

    // ADD COUNT KNWOING / ALL
    const divContent = document.getElementById("divContent");

    const divHeader = document.createElement("div");
    const divFilters = document.createElement("div");
    const divFilters2 = document.createElement("div");

    const h1Title = document.createElement("h1");
    const btnShowFilters = document.createElement("button");

    divContent.innerHTML = "";

    divHeader.id = "block-header";
    divFilters.id = "block-filters";
    divFilters2.id = "block-filters2";
    divFilters.className = "block-filters";
    divFilters2.className = "block-filters";

    h1Title.innerText = `${config.title} Cases`;
    btnShowFilters.innerText = "Filters";
    btnShowFilters.value = true;

    btnShowFilters.addEventListener("click", () => {
        divFilters.hidden = !divFilters.hidden;
        divFilters2.hidden = !divFilters2.hidden;

        btnShowFilters.value = btnShowFilters.value !== "true";
    })


    for (const filter of FILTER_LIST)
    {
        const count_item = config_rubiks.filter((f) => f.state === filter);

        const btnFilter = document.createElement("button");
        btnFilter.id = `btn_${filter}`;
        btnFilter.innerText = `${filter} ${count_item.length}`;
        btnFilter.value = true;
        btnFilter.className = filter;

        divFilters2.appendChild(btnFilter);

        btnFilter.addEventListener("click", () =>
        {
            btnFilter.value = btnFilter.value !== "true";
            filterItems(FILTER_LIST, config_rubiks);
        });
    }


    divHeader.appendChild(h1Title);
    divHeader.appendChild(btnShowFilters);
    divHeader.appendChild(divFilters);
    divHeader.appendChild(divFilters2);

    divContent.appendChild(divHeader);


    // for (const family of FAMILIES)
    // {
    //     const items = config_rubiks.filter((f) => f.familly === family);

    //     const h2Family = document.createElement("h2");
    //     h2Family.innerText = family;
    //     h2Family.id = family;

    //     const divGrid = document.createElement("div");
    //     divGrid.id = "block-grid";

    //     generateItems(divGrid, items);

    //     divContent.appendChild(h2Family);
    //     divContent.appendChild(divGrid);
    // }

        const divGrid = document.createElement("div");
        divGrid.id = "block-grid";

        generateItems(divGrid, config_rubiks);
        divContent.appendChild(divGrid);
}




function initRubiksPage()
{
    const divContent = document.createElement("div");
    divContent.id = "divContent";

    divMain.appendChild(divContent);

    showContent();
    createPopup();
}





initRubiksPage();