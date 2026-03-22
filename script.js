import lib from "./own_tailwindLib.js"
let ele = document.querySelectorAll('*')

ele.forEach(el=>{
    let cls = el.className ? el.className.split(" ") : []

    cls.forEach(cl=>{
        console.log(cl);
        
       let p = cl.split("-")
      // console.log(p);
       
        if(p.length < 3) return
    
        let key = p.slice(0,p.length-1).join("-")
        let value = p[p.length-1]
        //console.log(key);
        
        if(lib[key]){
            let {prop,unit} = lib[key]

            el.style[prop] = value+unit
        }
   
    })
})