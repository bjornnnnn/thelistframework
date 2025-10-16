// store, search, filter and order data


DC = {
    DCDATA : {},

    setEnv : function(key, value){
        this.DCDATA[key] = value
    },

    getEnv : function(key){
        return this.DCDATA[key]
    },

    getNewId : function(){
        return crypto.randomUUID()
    },

    matchId : function(id){
    return function(dobj){
        return (dobj._id == id )
        }
    },

    matchType : function(type){
        return function(dobj){
            return (dobj._type == type )
        }
    },

    getAll : function(data, matchFn){
        let result = []
        for (var dobj of data){
            if(matchFn(dobj)){result.push(dobj)}
        }
    return result
    },

    getFirst : function(data, matchFn){
        for (var dobj of data){
            if(matchFn(dobj)){return dobj}
        }
    },

    update : function(data, dObj){
        for(var i = 0; i < data.length; i++){
            
            if (data[i]._id == dObj._id){
                for (var k of Object.keys(dObj)){
                    data[i][k] = dObj[k]
                }
                //alert("updated data:" + JSON.stringify(data[i]))
                return data
            }
        }
        // If we came all the way here, the dObj did not exist in the data. Lets push it.
        data.push(dObj)
        return data
    }
}













testdata = [
     {_id:2, _type:"a", val1: 32}
    ,{_id:3, _type:"b", val1: 33}
    ,{_id:4, _type:"b", val1: 34}
    ,{_id:5, _type:"c", val1: 35}
    ,{_id:6, _type:"c", val1: 36}
    ,{_id:7, _type:"c", val1: 37}
    ,{_id:8, _type:"d", val1: 38}
    ,{_id:1, _type:"d", val1: 39}
    ,{_id:1, _type:"d", val1: 40}
    ,{_id:1, _type:"d", val1: 41}
]

