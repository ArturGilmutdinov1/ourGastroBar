import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useCocktailsStore = defineStore('cocktailsStore', () => {
  // Состояние (reactive state)
  const cocktails = ref([
    {
      id: 1,
      name: 'Маргарита',
    },
  ])
  // Геттеры (computed)
  // const getCocktailById = (id) => computed(() =>
  //   cocktails.value.find(c => c.id === id)
  // )

  // Действия (actions) - обычные функции
  // const addCocktail = (cocktail) => {
  //   cocktails.value.push(cocktail)
  // }

  // Возвращаем то, что должно быть доступно извне
  return {
    cocktails,
    // getCocktailById,
    // addCocktail
  }
})
