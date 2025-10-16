// Generic UI -->
function recycle_element(elemId){
    let elem = document.getElementById(elemId)
    elem.parentElement.removeChild(elem)
    console.debug(`Recycled element: ${elemId}`)
}

// The List

function mapItem(itemModel, itemInstance, additionalStyle=undefined){
    let li = document.createElement("li")
    let containerElemId = DC.getEnv("formcontainer")
    li.addEventListener("click", function(e){renderForm(containerElemId, itemModel, itemInstance)})
    colElems = []
    for (var i = 0; i < itemModel.cols; i++){
        let col = document.createElement("span")
        col.classList.add(`col${i + 1}`)
        if (additionalStyle != undefined){
            col.classList.add(additionalStyle)
        }
        colElems.push(col)
    }

    //  The information mapping goes here:    
    for (var i = 0; i < itemModel.cols; i++){
        if (itemModel.types[itemModel.colmapping[i]].id == "T_password"){
            colElems[i].innerHTML = "***************"
        } else {
            colElems[i].innerHTML = itemInstance[itemModel.colmapping[i]]
        }
    }

    for (var coldata of colElems){li.appendChild(coldata)}
    
    return li
}

function mapNewItem(itemModel,itemInstance, additionalStyle=undefined){
    let li = document.createElement("li")
    let containerElemId = DC.getEnv("formcontainer")
    li.addEventListener("click", function(e){renderForm(containerElemId, itemModel, itemInstance)})
    li.innerHTML = "Add Item"
    return li
}

function makeHeadObj(itemModel){
    let hObj = {}
    for (var i = 0; i < itemModel.colmapping.length; i++){
        hObj[itemModel.colmapping[i]] = itemModel.colnames[i] 
    }
    return hObj
}

function renderList(listElemId, itemModels, itemData, itemType){
    let listElem = document.createElement("ul")
    listElem.appendChild(mapNewItem({"_id": DC.getNewId(), "_type": itemType} ))

    listElem.id = listElemId
    let itemModel = itemModels[itemType]
    listElem.appendChild(mapItem(itemModel, makeHeadObj(itemModel), additionalStyle="headtitle"))
    for (dobj of itemData){
        if (dobj._type == itemType){
            listElem.appendChild(mapItem(itemModel, dobj))
        }
    }
    return listElem
}

function renderTable(data, itemModels, containerElemId, data_type){
    let contElem = document.getElementById(containerElemId)
    contElem.innerHTML = `<h3>List of ${data_type}</h3>`
    let alst = renderList("theList", itemModels, data, data_type)
    contElem.appendChild(alst)
}



function renderToc(data, itemModels, containerElemId){

    let renderTableClosure = function(data, itemModels, type){
        return (evt) => {renderTable(data, itemModels, DC.getEnv("listcontainer"), type)}
    }    
    let toc = document.getElementById(containerElemId)
    let tocElems = DC.getAll(data, DC.matchType("_meta_toc"))
    for (var dobj of tocElems){
        let a = document.createElement("span")
        a.classList.add("showtablebutton")
        a.addEventListener('click', renderTableClosure(data, itemModels, dobj.type_ref))
        a.innerHTML = `${dobj.type_ref}&nbsp;`
        toc.appendChild(a)
    }

}

function showExportData(){
    var data = JSON.stringify(globaldata, null, 2);
    myWindow = window.open("data:text/html," + encodeURIComponent(data),
                       "_blank", "width=200,height=100");
    myWindow.focus();
}

function renderExportButton(parentContainerId){
    let exportButton = document.createElement("span")
    exportButton.setAttribute("class", "cornerbutton")
    exportButton.innerHTML = "E"
    exportButton.addEventListener("click", (evt) => {showExportData()})
    let parent = document.getElementById(parentContainerId)
    parent.appendChild(exportButton)
}



