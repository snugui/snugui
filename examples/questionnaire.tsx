"use client"

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/snug/questionnaire"

export default function Example() {
  return (
    <Questionnaire
      className="w-full max-w-md"
      items={[{ name: "when" }, { name: "team" }]}
      onSubmit={(event) => event.preventDefault()}
    >
      <QuestionnaireItem name="when">
        <QuestionnaireTitle>When do you want to launch?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="soon">This week</QuestionnaireChoice>
          <QuestionnaireChoice value="later">No rush</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireItem name="team">
        <QuestionnaireTitle>Is it for a team?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="yes">Yes</QuestionnaireChoice>
          <QuestionnaireChoice value="no">No</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}
