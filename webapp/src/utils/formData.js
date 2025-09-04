const objectToFormData=(obj)=>{
    const formData=new FormData()
    Object.keys(obj).map((field)=>{
        formData.append(field,obj[field])
    })

    return formData
}