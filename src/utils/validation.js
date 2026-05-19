const validateEmailAndPassword = (email, password, name = null, isSignUp = false) => {
    const isValidEmail = /^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/m.test(email);
    const isPasswordValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);
    
    if (!isValidEmail) return "Email is not Valid"
    if (!isPasswordValid) return "Password is not Valid"
    if (isSignUp) {
        const isValidName = /^[a-zA-Z\u00C0-\u00ff]{2,}(?: [a-zA-Z\u00C0-\u00ff]+){0,}$/m.test(name || '');
        if (!isValidName) return "Name is not Valid"
    }

    return null
}
export default validateEmailAndPassword