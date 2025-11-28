import { useState } from "react";
import API from "../services/api";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    state: "",
    city: "",
    country: "",
    pincode: "",
    password: "",
    profile_image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profile_image") {
      setFormData({ ...formData, profile_image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const validateForm = () => {
    const nameRegex = /^[A-Za-z ]{3,}$/;
    const phoneRegex = /^[0-9]{10,15}$/;
    const pincodeRegex = /^[0-9]{4,10}$/;
    const passwordRegex = /^(?=.*[0-9]).{6,}$/;

    if (!nameRegex.test(formData.name)) {
      alert("Name must be at least 3 characters and alphabets only.");
      return false;
    }
    if (!phoneRegex.test(formData.phone)) {
      alert("Phone must be 10–15 digits.");
      return false;
    }
    if (formData.address.length > 150) {
      alert("Address max length is 150 characters.");
      return false;
    }
    if (!formData.state || !formData.city || !formData.country) {
      alert("State, City, and Country are required.");
      return false;
    }
    if (!pincodeRegex.test(formData.pincode)) {
      alert("Pincode must be 4–10 digits.");
      return false;
    }
    if (formData.profile_image) {
      const allowedTypes = ["image/jpeg", "image/png"];
      if (!allowedTypes.includes(formData.profile_image.type)) {
        alert("Profile image must be JPG or PNG.");
        return false;
      }
      if (formData.profile_image.size > 2 * 1024 * 1024) {
        alert("Profile image must be less than 2MB.");
        return false;
      }
    }
    if (!passwordRegex.test(formData.password)) {
      alert("Password must be at least 6 characters and include a number.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    const res = await API.post("/users/register", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    alert("Signup Successful!");
    console.log(res.data);

  } catch (error) {
    console.log(error);
    alert(error.response?.data?.message || "Error occurred");
  }
  };


  return (
    <div style={{ margin: "50px" }}>
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input name="name" type="text" placeholder="Name" onChange={handleChange} required /><br/><br/>
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required /><br/><br/>
        <input name="phone" type="text" placeholder="Phone" onChange={handleChange} required /><br/><br/>
        <input name="address" type="text" placeholder="Address" onChange={handleChange} /><br/><br/>
        <input name="state" type="text" placeholder="State" onChange={handleChange} required /><br/><br/>
        <input name="city" type="text" placeholder="City" onChange={handleChange} required /><br/><br/>
        <input name="country" type="text" placeholder="Country" onChange={handleChange} required /><br/><br/>
        <input name="pincode" type="text" placeholder="Pincode" onChange={handleChange} required /><br/><br/>
        <input name="profile_image" type="file" accept="image/png, image/jpeg" onChange={handleChange} /><br/><br/>
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required /><br/><br/>
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}

export default Signup;
