// The form

function getFormAsObj(formId){
    let formElem = document.getElementById(formId)
    let fd = new FormData(formElem)
    return Object.fromEntries(fd.entries())

}

function updateDObjFromForm(formId){
    let dObj = getFormAsObj(formId)
    globaldata =  DC.update(globaldata, dObj)
}



function renderForm(containerElemId, itemModel, dataObj = undefined){
    clearBoard() //recycle_element?
    let parent = document.getElementById(containerElemId)

    let dform = document.createElement("form")
    let formId = `${containerElemId}_form` 
    dform.id = formId
    let keys = Object.keys(itemModel.types)
    for (var k of keys ){
        console.debug(`model: ${JSON.stringify(itemModel)}`)
        console.debug(`model.types["${k}"]`)
        let inpElem = itemModel.types[k].formItem(k)    
        dform.appendChild(inpElem)
        parent.appendChild(dform)
        if (dataObj !== undefined){
            console.debug(`setting ${k} to ${dataObj[k]}`)
            itemModel.types[k].setValue(k, dataObj[k])
        }
    }


    let bottomButtonSpan = document.createElement("span")
    bottomButtonSpan.setAttribute("class", "bottombuttonspan")


    cancelButton = document.createElement("input")
    cancelButton.setAttribute("type", "button")
    cancelButton.setAttribute("class", "buttonclass")

    cancelButton.value = "Cancel"
    cancelButton.addEventListener("click", function(e){
        recycle_element(`${formId}`)
    })
    bottomButtonSpan.appendChild(cancelButton)

    dbutton = document.createElement("input")
    dbutton.setAttribute("type", "button")
    dbutton.setAttribute("class", "buttonclass")
    dbutton.value = "OK"
    dbutton.addEventListener("click", function(e){
        updateDObjFromForm(`${formId}`)
        recycle_element(`${formId}`)
    })
    bottomButtonSpan.appendChild(dbutton)
    
    dform.appendChild(bottomButtonSpan)
}
