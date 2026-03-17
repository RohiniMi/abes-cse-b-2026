import { readFile } from "./helper.js";

export const login = async (userDetails, FILE) => {
    const { email, password } = userDetails;
    const users = await readFile(FILE);

    if (users.length === 0) return { message: "User is not Registered" };

    const user = users.find((user) => user.email === email);
    if (!user) return { message: "User is not Registered" };

    return user.password === password
        ? { message: "Login Successful" }
        : { message: "Incorrect Password" }
}
// login({ email: "awley0@apache.org", password: "eC8+x6HGism8" }, "./users.json")
//     .then((response) => console.log(response))