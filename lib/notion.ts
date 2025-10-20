import { Client } from '@notionhq/client';
import { MealEntry, Recipe } from '@/types/notion';

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

const WEEKLY_MEAL_PLAN_ID = process.env.NOTION_WEEKLY_MEAL_PLAN_ID!;
const RECIPE_BOOK_ID = process.env.NOTION_RECIPE_BOOK_ID!;

export async function getMealEntriesByDateRange(
  startDate: string,
  endDate: string
): Promise<MealEntry[]> {
  const response = await notion.databases.query({
    database_id: WEEKLY_MEAL_PLAN_ID,
    filter: {
      and: [
        {
          property: 'Date',
          date: {
            on_or_after: startDate,
          },
        },
        {
          property: 'Date',
          date: {
            on_or_before: endDate,
          },
        },
      ],
    },
    sorts: [
      {
        property: 'Date',
        direction: 'ascending',
      },
    ],
  });

  return response.results.map((page: any) => {
    const props = page.properties;

    // Extract meal cost - could be in formula as string or number
    let mealCost: number | null = null;
    if (props['Meal Cost']?.formula?.type === 'number') {
      mealCost = props['Meal Cost'].formula.number;
    } else if (props['Meal Cost']?.formula?.type === 'string') {
      const costStr = props['Meal Cost'].formula.string;
      if (costStr && !isNaN(parseFloat(costStr))) {
        mealCost = parseFloat(costStr);
      }
    }

    // Extract recipe cost from rollup
    let recipeCost: number | null = null;
    if (props['Recipe Cost']?.rollup?.type === 'number') {
      recipeCost = props['Recipe Cost'].rollup.number;
    }

    // Use recipe cost if meal cost is null
    const finalCost = mealCost !== null ? mealCost : recipeCost;

    return {
      id: page.id,
      meal: props.Meal?.title?.[0]?.plain_text || '',
      date: props.Date?.date?.start || '',
      mealType: props['Meal Type']?.select?.name || '',
      isLeftovers: props['Is Leftovers?']?.checkbox || false,
      recipeCost: recipeCost,
      mealCost: finalCost,
    };
  });
}

export async function getRecipes(): Promise<Recipe[]> {
  const response = await notion.databases.query({
    database_id: RECIPE_BOOK_ID,
  });

  return response.results.map((page: any) => {
    const props = page.properties;

    return {
      id: page.id,
      name: props.Name?.title?.[0]?.plain_text || '',
      totalCost: props['Total Recipe Cost']?.number || null,
      servings: props.Servings?.number || null,
      rating: props.Rating?.select?.name || null,
      status: props.Status?.status?.name || null,
      url: props.URL?.url || null,
    };
  });
}
