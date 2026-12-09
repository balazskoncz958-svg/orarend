export const url = "https://raw.githubusercontent.com/mkatay/json_bells/refs/heads/main/rules"

export async function getData(url, callback) {

    try {

        const response = await fetch(url)
        const data = await response.json()

        callback(data)

    } catch (error) {
        console.error("Hiba az adatok lekérésekor: ", error);
    }
}