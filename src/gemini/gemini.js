export async function gemini(
  input,
  file,
  targetRole,
  setError
) {

  try {

    const formData = new FormData();

    formData.append(
      "input",
      input
    );

    formData.append(
      "targetRole",
      targetRole
    );

    if (file) {

      formData.append(
        "resume",
        file
      );

    }

    const response = await fetch(
      "/api/analyze",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    if (!response.ok) {

      setError(
        data.error ||
        "An error occurred while analyzing the resume."
      );

      return null;
    }

    return data.result;

  } catch (error) {

    console.error(
      "Backend API Error:",
      error
    );

    setError(
      "Unable to connect to the resume analysis service."
    );

    return null;
  }
}