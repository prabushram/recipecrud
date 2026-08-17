import React, { useState } from "react";

const initialFormState = {
  name: "",
  cuisine: "",
  photo: "",
  ingredients: "",
  preparation: "",
};

function RecipeCreate({ createRecipe }) {
  const [formData, setFormData] = useState(initialFormState);

  const handleChange = ({ target }) => {
    const { name, value } = target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newRecipe = { ...formData };

    createRecipe(newRecipe);
    setFormData(initialFormState);
  };

  return (
    <form name="create" onSubmit={handleSubmit} className="create-form">
      <div className="create-form-row">
        <div className="create-input-group">
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
          />
        </div>

        <div className="create-input-group">
          <input
            id="cuisine"
            name="cuisine"
            value={formData.cuisine}
            onChange={handleChange}
            placeholder="Cuisine"
          />
        </div>

        <div className="create-input-group">
          <input
            id="photo"
            name="photo"
            value={formData.photo}
            onChange={handleChange}
            placeholder="URL"
          />
        </div>

        <div className="create-input-group large">
          <textarea
            id="ingredients"
            name="ingredients"
            value={formData.ingredients}
            onChange={handleChange}
            placeholder="Ingredients"
          />
        </div>

        <div className="create-input-group large">
          <textarea
            id="preparation"
            name="preparation"
            value={formData.preparation}
            onChange={handleChange}
            placeholder="Preparation"
          />
        </div>

        <button type="submit" className="create-button">Create</button>
      </div>
    </form>
  );
}

export default RecipeCreate;
