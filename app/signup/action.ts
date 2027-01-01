"use server";
export async function sendCode(formData: FormData){
    const fullName = String(formData.get("fullName") ?? "").trim();
    const businessName = String(formData.get("businessName") ?? "").trim();
    const phoneTyped = String(formData.get("phone") ?? "");
    const digits = phoneTyped.replace(/\D/g, "");
    const phone = digits.startsWith("0") ? digits.slice(1) : digits;
    const agreed = formData.get("agreed");
    console.log({fullName, businessName, phone, agreed})
    
    if (fullName === "" || businessName === "") {
        console.log("Please fill in your name and business name.");
        return;
    }
    if (!/^[789]\d{9}$/.test(phone)) {
        console.log("Please enter a valid phone number.");
        return;
    }
        if (agreed === null) {
        console.log("Please agree to the Terms to continue.");
        return;
    }



}