import type { ReadPrompt } from "./promptReader";

// Guardrails for the feelings search: decide, before asking the database,
// whether a request is something SceneHawk can answer. Deterministic, like the
// prompt reader: no API key, and the same request always gets the same answer.
//
// The search only knows films. Anything it doesn't recognise as a feeling or a
// genre becomes a story word, so an unrelated question ("how do I fix my car")
// would otherwise come back as a list of films whose plots mention cars.

export type RequestCheck =
  /** Has a feeling, genre or story word worth searching for. */
  | "ok"
  /** A question or task for something other than films. */
  | "off_topic"
  /** Nothing we can search for: no feeling, genre or story word. */
  | "empty";

// Words that show the person is asking about films.
const FILM_WORDS = new Set(
  (
    "movie movies film films flick flicks cinema watch watching watched " +
    "series show shows recommend recommendation recommendations plot plots " +
    "story stories character characters director directed actor actors " +
    "actress scene scenes sequel documentary"
  ).split(" "),
);

// Openings of a question or task. A request that starts like this, names no
// feeling or genre and never mentions films is treated as off topic.
const QUESTION_OR_TASK = new Set(
  (
    "how what whats why who whos when where wheres which is are am can could " +
    "should would will do does did write explain calculate solve translate " +
    "define summarize summarise"
  ).split(" "),
);

// Greetings and small talk: nothing to search for.
const SMALL_TALK = new Set(
  (
    "hello hi hey hiya yo sup thanks thank thx bye goodbye ok okay cool nice " +
    "lol yes yeah yep nope morning afternoon"
  ).split(" "),
);

function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
}

export function checkRequest(message: string, read: ReadPrompt): RequestCheck {
  const asksForFeelingOrGenre =
    read.feelings.length > 0 ||
    read.avoid.length > 0 ||
    read.genres.length > 0 ||
    read.notGenres.length > 0;
  if (asksForFeelingOrGenre) return "ok";

  const words = tokens(message);
  const mentionsFilms = words.some((w) => FILM_WORDS.has(w));
  if (!mentionsFilms && words.length > 0 && QUESTION_OR_TASK.has(words[0])) {
    return "off_topic";
  }
  if (read.storyTerms.length > 0 && read.storyTerms.every((w) => SMALL_TALK.has(w))) {
    return "off_topic";
  }
  return read.storyTerms.length > 0 ? "ok" : "empty";
}
