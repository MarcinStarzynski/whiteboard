import { supbase } from "../lib/supbase";
import type { Stroke } from "../types/Stroke";

export const MAIN_BOARD_ID = "00000000-0000-0000-0000-000000000001"

export interface BoardData {
  id: string;
  strokes: Stroke[];
  history: Stroke[][];
  history_index: number;
  updated_at: string;
}

export async function loadBoard(id: string = MAIN_BOARD_ID): Promise<{ strokes: Stroke[], history: Stroke[][], history_index: number }> {
  const {data, error} = await supbase
    .from('boards')
    .select('strokes, history, history_index')
    .eq('id', id)
    .maybeSingle()

    if(error) throw error
    return {
      strokes: (data?.strokes as Stroke[]) ?? [],
      history: (data?.history as Stroke[][]) ?? [[]],
      history_index: (data?.history_index as number) ?? 0
    }
}

export async function saveBoard(strokes: Stroke[], history: Stroke[][], history_index: number, id: string = MAIN_BOARD_ID): Promise<void> {
  const {error} = await supbase
    .from('boards')
    .upsert({
      id, 
      strokes,
      history,
      history_index,
      updated_at: new Date().toISOString()
    } as BoardData)

    if (error) throw error
}