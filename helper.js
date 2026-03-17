import fs from "fs/promises";
export const readFile = async (FILE) => {
    try {
        const data = await fs.readFile(FILE, "utf-8");
        return JSON.parse(data);
    } catch (error) {
        return { message: "Unable to read file" };
    }
}
// readFile("./users.json")
//     .then((data) => console.log(data));
