// Types

const T_text = {
    id : "T_text",

    formItem : function(itemName, labelText){
        let sp = document.createElement("span")
        
        let label = document.createElement("label")
        label.setAttribute("for", itemName)
        label.innerHTML = itemName
        sp.appendChild(label)

        let tinput = document.createElement("input")
        tinput.setAttribute("type", "text")
        tinput.id = itemName
        tinput.name = itemName
        sp.appendChild(tinput)
        
        return sp
    },
    setValue : function(itemName, value){
        let elem = document.getElementById(itemName)
        elem.value = value
    }, 
    getValue : function(itemName){
        let elem = document.getElementById(itemName)
        return elem.value
    }
}

const T_textarea = {
    id : "T_textarea",
    
    formItem : function(itemName, labelText){
        let sp = document.createElement("span")
        
        let label = document.createElement("label")
        label.setAttribute("for", itemName)
        label.innerHTML = itemName
        sp.appendChild(label)

        let tinput = document.createElement("textarea")
        tinput.setAttribute("cols", "30")
        tinput.setAttribute("rows", "5")
        tinput.classList.add("formtextarea")
        tinput.id = itemName
        tinput.name = itemName
        sp.appendChild(tinput)
        return sp
    },

    setValue : function(itemName, value){
        let elem = document.getElementById(itemName)
        elem.value = value
    },

    getValue : function(itemName){
        let elem = document.getElementById(itemName)
        return elem.value
    }
}

const T_password = {
    id : "T_password",
    
    formItem : function(itemName, labelText){
        let sp = document.createElement("span")
        
        let label = document.createElement("label")
        label.setAttribute("for", itemName)
        label.innerHTML = itemName
        sp.appendChild(label)

        let tinput = document.createElement("input")
        tinput.setAttribute("type", "password")
        tinput.id = itemName
        tinput.name = itemName
        sp.appendChild(tinput)
        
        return sp
    },
    setValue : function(itemName, value){
        let elem = document.getElementById(itemName)
        elem.value = value
    }, 
    getValue : function(itemName){
        let elem = document.getElementById(itemName)
        return elem.value
    }
}


function getListFromEnumRef(data, enumRef){
    // Enumrefs points to a datatype having 
    // {references_type:ModelTypeId, references_field:fieldName}
    enumlist = []
    let fref = DC.getFirst(data, DC.matchType(enumRef))
    let sref = DC.getAll(data, DC.matchType(fref.references_type))
    for (var dobj of sref){
        enumlist.push(dobj[fref.references_field])
    }
    return enumlist
}

class T_enum_ref {

    constructor(typeReference){
        this.refType = typeReference
        this.id = "T_enum_ref"
    }

    formItem(itemName){
        let sp = document.createElement("span")
        let label = document.createElement("label")
        label.setAttribute("for", itemName)
        label.innerHTML = itemName
        sp.appendChild(label)

        let enumelem = document.createElement("select")
        enumelem.name = itemName
        enumelem.id = itemName
        let enumVals = getListFromEnumRef(globaldata, this.refType)
        for (var enumVal of enumVals){
            let option = document.createElement("option")
            option.value = enumVal
            option.innerHTML = enumVal
            enumelem.appendChild(option)
        }
        sp.appendChild(enumelem)
        return sp
    }

    setValue(itemName, value){
        let elem = document.getElementById(itemName)
        elem.value = value
    }

     
    getValue(itemName){
        let elem = document.getElementById(itemName)
        return elem.value
    }
}

const T_date = {
    id : "T_date",
    
    formItem : function(itemName){
        let sp = document.createElement("span")
        
        let label = document.createElement("label")
        label.setAttribute("for", itemName)
        label.innerHTML = itemName
        sp.appendChild(label)

        let tinput = document.createElement("input")
        tinput.setAttribute("type", "date")
        tinput.id = itemName
        tinput.name = itemName
        sp.appendChild(tinput)
        
        return sp
    },
    
    setValue : function(itemName, value){
        let elem = document.getElementById(itemName)
        elem.value = value
    }, 

    getValue : function(itemName){
        let elem = document.getElementById(itemName)
        return elem.value
    }
}

const T_hidden = {
    id : "T_hidden",
    
    formItem : function(itemName){
        let tinput = document.createElement("input")
        tinput.setAttribute("type", "hidden")
        tinput.id = itemName
        tinput.name = itemName
        return tinput
    },
    setValue : function(itemName, value){
        let elem = document.getElementById(itemName)
        console.debug(`elem: ${elem}`)
        elem.value = value
    }, 
    getValue : function(itemName){
        let elem = document.getElementById(itemName)
        return elem.value
    }}

const T_number = {
    id : "T_number",
    
    formItem : function(itemName){
        let sp = document.createElement("span")
        
        let label = document.createElement("label")
        label.setAttribute("for", itemName)
        label.innerHTML = itemName
        sp.appendChild(label)

        let tinput = document.createElement("input")
        tinput.setAttribute("type", "number")
        tinput.id = itemName
        tinput.name = itemName
        sp.appendChild(tinput)
        
        return sp
    },
    setValue : function(itemName, value){
        let elem = document.getElementById(itemName)
        elem.value = value
    }, 
    getValue : function(itemName){
        let elem = document.getElementById(itemName)
        return elem.value
    }
}
