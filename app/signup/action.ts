"use server";
export async function sendCode(formData: FormData){
    const fullName = formData.get("fullName");
    const businessName = formData.get("businessName")
    const phone = formData.get("phone");
    const agreed = formData.get("agreed");
    console.log({fullName, businessName, phone, agreed})

}