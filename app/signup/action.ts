"use server";
export async function sendCode(prevState: unknown, formData: FormData){
    const fullName = String(formData.get("fullName") ?? "").trim();
    const businessName = String(formData.get("businessName") ?? "").trim();
    const phoneTyped = String(formData.get("phone") ?? "");
    const digits = phoneTyped.replace(/\D/g, "");
    const phone = digits.startsWith("0") ? digits.slice(1) : digits;
    const agreed = formData.get("agreed");
    const fail = (error: string) => ({error, fullName, businessName, phoneTyped,});
    console.log({fullName, businessName, phone, agreed})
    
    if (fullName === "" || businessName === "") {
        return fail ("Please fill in your name and business name.");
    }
    if (!/^[789]\d{9}$/.test(phone)) {
        return fail("Please enter a valid phone number.");
    }
        if (agreed === null) {
        return fail("Please agree to the Terms to continue.");
    }
    return null;


}