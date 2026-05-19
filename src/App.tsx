import { useEffect } from "react"

type Chef = {
  id: number
}

const App = () => {
  async function getChefBirthday(recipeId: number): Promise<object | null> {
    try {
      const recipeResponse = await fetch(`https://dummyjson.com/recipes/${recipeId}`)
      if (!recipeResponse.ok) {
        throw new Error(`Errore http ${recipeResponse.status}`)
      }
      const recipeDati: unknown = await recipeResponse.json()
      if (
        recipeDati && typeof recipeDati === "object" &&
        "id" in recipeDati && typeof recipeDati.id === "number"
      ) {
        console.log(recipeDati)
        return recipeDati
      }

      try {
        const chefResponse = await fetch(`https://dummyjson.com/users/${recipeDati.userId}`)
        if (!chefResponse.ok) {
          throw new Error(`Errore http ${chefResponse.status}`)
        }
        const chefDati: Chef = await chefResponse.json()
        if (
          chefDati && typeof chefDati === "object" &&
          "id" in chefDati && typeof chefDati.id === "number"
        ) {
          console.log(chefDati)
          return chefDati
        }
      } catch (err) {
        if (err instanceof Error) {
          console.error(err.message)
        } else {
          console.error(err)
        }
        return null
      }

    } catch (err) {
      if (err instanceof Error) {
        console.error(err.message)
      } else {
        console.error(err)
      }
      return null
    }
  }

  useEffect(() => {
    getChefBirthday(1)
  }, [])

  return
}

export default App