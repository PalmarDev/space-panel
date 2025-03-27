"use client";

import React, { useEffect, useState } from "react";

import axios from "axios";

import { apiService } from "@/services/apiServices";

import Swal from "sweetalert2";

import AreaCodeSelector from "@/components/AreaCodeSelector";
import {
  validateTextWithSpaces,
  validateEmail,
  validatePassword,
  validateNumber,
} from "@/utils/validation";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/modal";

import { CreateUser } from "@/utils/dataInterface";
import { TiUserAdd } from "react-icons/ti";

import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Spinner } from "@heroui/react";

const AddUser: React.FC = () => {
  const [areaCode, setAreaCode] = useState<string>("+1");
  const [selectedRole, setSelectedRole] = useState<string>("");
  useEffect(() => {
    console.log("selectedRole", selectedRole);
  }, [selectedRole]);

  const [isLoadingUser, setIsLoadingUser] = useState(false);
  const [errorMessages, setErrorMessages] = useState({
    name: {
      error: "Name can only contain letters and spaces, minimum 1 characters",
      valid: "Name is valid",
      empty: "Name cannot be empty",
      isError: false,
      isEmpty: false,
      isValid: false,
    },
    lastname: {
      error:
        "Last Name can only contain letters and spaces, minimum 1 characters",
      valid: "Last Name is valid",
      empty: "Last Name cannot be empty",
      isError: false,
      isEmpty: false,
      isValid: false,
    },
    email: {
      error: "Email must be valid as mail@example.com",
      valid: "Email is valid",
      empty: "Email cannot be empty",
      isError: false,
      isEmpty: false,
      isValid: false,
    },
    password: {
      error:
        "Password must be minimum 8 characters long and contain numbers, at least one capital letter and only the special caracters _ . $ *",
      valid: "Password is valid",
      empty: "Password cannot be empty",
      match: "Passwords do not match",
      isMatch: false,
      isError: false,
      isEmpty: false,
      isValid: false,
    },
    confirmPassword: {
      error:
        "Password must be minimum 8 characters long and contain numbers, at least one capital letter and only the special caracters _ . $ *",
      valid: "Password is valid",
      empty: "Password Confirmation cannot be empty",
      match: "Passwords do not match",
      isMatch: false,
      isError: false,
      isEmpty: false,
      isValid: false,
    },
    phone: {
      error: "Phone Number can only contain numbers",
      valid: "Phone Number is valid",
      empty: "Phone Number cannot be empty",
      isError: false,
      isEmpty: false,
      isValid: false,
    },
  });
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [formData, setFormData] = useState<CreateUser>({
    name: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: {
      areaCode: areaCode,
      number: "",
    },
    role: "",
  });

  const handleBuildPhone = (field: string, value: string) => {
    if (field === "areaCode") {
      setFormData({
        ...formData,
        phone: { ...formData.phone, areaCode: value },
      });
    } else if (field === "number") {
      if (validateNumber(value) === "empty") {
        setErrorMessages({
          ...errorMessages,
          phone: {
            ...errorMessages.phone,
            isError: false,
            isEmpty: true,
            isValid: false,
          },
        });
      } else if (validateNumber(value)) {
        setErrorMessages({
          ...errorMessages,
          phone: {
            ...errorMessages.phone,
            isError: false,
            isEmpty: false,
            isValid: true,
          },
        });
        setFormData({
          ...formData,
          phone: { ...formData.phone, number: value },
        });
      } else {
        setErrorMessages({
          ...errorMessages,
          phone: {
            ...errorMessages.phone,
            isError: true,
            isEmpty: false,
            isValid: false,
          },
        });
      }
    }
  };

  const handleFieldChange = (
    field: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    switch (field) {
      case "name":
        if (validateTextWithSpaces(e.target.value) === "empty") {
          setErrorMessages({
            ...errorMessages,
            name: {
              ...errorMessages.name,
              isError: false,
              isEmpty: true,
              isValid: false,
            },
          });
        } else if (validateTextWithSpaces(e.target.value)) {
          setErrorMessages({
            ...errorMessages,
            name: {
              ...errorMessages.name,
              isError: false,
              isEmpty: false,
              isValid: true,
            },
          });
          setFormData({
            ...formData,
            name: e.target.value,
          });
        } else {
          setErrorMessages({
            ...errorMessages,
            name: {
              ...errorMessages.name,
              isError: true,
              isEmpty: false,
              isValid: false,
            },
          });
        }
        break;
      case "lastname":
        if (validateTextWithSpaces(e.target.value) === "empty") {
          setErrorMessages({
            ...errorMessages,
            lastname: {
              ...errorMessages.lastname,
              isError: false,
              isEmpty: true,
              isValid: false,
            },
          });
        } else if (validateTextWithSpaces(e.target.value)) {
          setErrorMessages({
            ...errorMessages,
            lastname: {
              ...errorMessages.lastname,
              isError: false,
              isEmpty: false,
              isValid: true,
            },
          });
          setFormData({
            ...formData,
            lastname: e.target.value,
          });
        } else {
          setErrorMessages({
            ...errorMessages,
            lastname: {
              ...errorMessages.lastname,
              isError: true,
              isEmpty: false,
              isValid: false,
            },
          });
        }
        break;
      case "email":
        if (validateEmail(e.target.value) === "empty") {
          setErrorMessages({
            ...errorMessages,
            email: {
              ...errorMessages.email,
              isError: false,
              isEmpty: true,
              isValid: false,
            },
          });
        } else if (validateEmail(e.target.value)) {
          setErrorMessages({
            ...errorMessages,
            email: {
              ...errorMessages.email,
              isError: false,
              isEmpty: false,
              isValid: true,
            },
          });
          setFormData({
            ...formData,
            email: e.target.value,
          });
        } else {
          setErrorMessages({
            ...errorMessages,
            email: {
              ...errorMessages.email,
              isError: true,
              isEmpty: false,
              isValid: false,
            },
          });
        }
        break;
      case "password":
        if (validatePassword(e.target.value) === "empty") {
          setErrorMessages({
            ...errorMessages,
            password: {
              ...errorMessages.password,
              isError: false,
              isEmpty: true,
              isValid: false,
            },
          });
        } else if (validatePassword(e.target.value)) {
          setErrorMessages({
            ...errorMessages,
            password: {
              ...errorMessages.password,
              isError: false,
              isEmpty: false,
              isValid: true,
            },
          });
          setFormData({
            ...formData,
            password: e.target.value,
          });
        } else {
          setErrorMessages({
            ...errorMessages,
            password: {
              ...errorMessages.password,
              isError: true,
              isEmpty: false,
              isValid: false,
            },
          });
        }
        break;
      case "confirmPassword":
        if (validatePassword(e.target.value) === "empty") {
          setErrorMessages({
            ...errorMessages,
            confirmPassword: {
              ...errorMessages.confirmPassword,
              isError: false,
              isEmpty: true,
              isValid: false,
              isMatch: false,
            },
          });
        } else if (validatePassword(e.target.value)) {
          if (e.target.value === formData.password) {
            setErrorMessages({
              ...errorMessages,
              confirmPassword: {
                ...errorMessages.confirmPassword,
                isError: false,
                isEmpty: false,
                isValid: true,
                isMatch: true,
              },
            });
            setFormData({
              ...formData,
              confirmPassword: e.target.value,
            });
          } else {
            setErrorMessages({
              ...errorMessages,
              confirmPassword: {
                ...errorMessages.confirmPassword,
                isEmpty: false,
                isValid: false,
                isMatch: false,
              },
            });
          }
        } else {
          setErrorMessages({
            ...errorMessages,
            confirmPassword: {
              ...errorMessages.confirmPassword,
              isError: true,
              isEmpty: false,
              isValid: false,
              isMatch: false,
            },
          });
        }
        break;
      case "default":
        break;
    }
  };
  const handleCreateAccount = async () => {
    try {
      setIsLoadingUser(true);
      console.log("formData to Create User: ", formData);

      if (
        validateTextWithSpaces(formData.name) === "empty" ||
        !validateTextWithSpaces(formData.name) ||
        validateTextWithSpaces(formData.lastname) === "empty" ||
        !validateTextWithSpaces(formData.lastname) ||
        validateEmail(formData.email) === "empty" ||
        !validateEmail(formData.email) ||
        validatePassword(formData.password) === "empty" ||
        !validatePassword(formData.password) ||
        validatePassword(formData.confirmPassword) === "empty" ||
        !validatePassword(formData.confirmPassword)
      ) {
        Swal.fire({
          title: "Please check all the fields and try again.",
          icon: "error",
          confirmButtonText: "Close",
          timer: 1500,
        });
        setIsLoadingUser(false);
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        Swal.fire({
          title: "Passwords do not match. Please try again.",
          icon: "error",
          confirmButtonText: "Close",
          timer: 2000,
        });
        setIsLoadingUser(false);
        return;
      }

      const response = await apiService.createUser(formData);

      if (response.message === "User created successfully") {
        Swal.fire({
          title: "User created successfully.",
          icon: "success",
          confirmButtonText: "Close",
          timer: 2000,
        });
        setIsLoadingUser(false);
      } else {
        console.log("Unexpected response:", response);
        setIsLoadingUser(false);
      }
    } catch (err: unknown) {
      setIsLoadingUser(false);
      if (axios.isAxiosError(err) && err.response) {
        console.log(
          "Error creating customer:",
          err.response.data?.message || "Unknown error"
        );
      } else {
        console.log("Error creating customer:", err);
      }
    }
  };

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const togglePassword = (source: string) => {
    if (source === "password") {
      setShowPassword(!showPassword);
    } else if (source === "confirmPassword") {
      setShowConfirmPassword(!showConfirmPassword);
    }
  };

  const handleSelect = (role: string) => {
    setFormData((prev) => ({
      ...prev,
      role: prev.role === role ? "" : role, // Si el mismo rol está seleccionado, lo deselecciona; de lo contrario, lo guarda
    }));
  };

  return (
    <div className="flex flex-col">
      <div className="flex bgred-300">
        <button
          className="flex bg-blue-600 hover:bg-blue-900 text-white rounded-lg gap-1 items-center p-2"
          onClick={onOpen}
        >
          <TiUserAdd className="text-xl " />
          <p className=" text-xs sm:text-sm">Add User</p>
        </button>
      </div>
      <div>
        <Modal
          className="bg-white text-black"
          isOpen={isOpen}
          onOpenChange={onOpenChange}
        >
          <ModalContent>
            {() => (
              <>
                <ModalHeader className="flex flex-col gap-1 text-[#858e5b] font-bold text-2xl">
                  Create User
                </ModalHeader>
                <ModalBody>
                  <form className="flex flex-col hfull  bgcyan-800 w-full bgorange-300">
                    <div
                      id="fields"
                      className="flex flex-col py-8 w-[80%] max-h-[300px] overflow-y-auto   place-self-center"
                    >
                      <div
                        id="name-lastname"
                        className="flex w-full bgblue-500"
                      >
                        <div
                          id="name"
                          className="flex flex-col w-full gap-1 p-2 bgrose-400"
                        >
                          <input
                            id="fieldName"
                            className={`bg-white w-full p-3 text-[#828282] border-2  ${
                              errorMessages.name.isError ||
                              errorMessages.name.isEmpty
                                ? "border-red-500"
                                : errorMessages.name.isValid
                                ? "border-green-500"
                                : "border-[#828282]"
                            } outline-none rounded-full max-lg:drop-shadow-[0px_1.8px_1.8px_rgba(0,0,0,1)]`}
                            type="text"
                            placeholder="First Name"
                            onChange={(e) => {
                              handleFieldChange("name", e);
                            }}
                          />
                          <div className="text-red-500 text-xs px-4 min-h-[25px]">
                            {errorMessages.name.isError && (
                              <p className="max-lg:bg-white/80 p-1 rounded-md">
                                {errorMessages.name.error}
                              </p>
                            )}
                            {errorMessages.name.isEmpty && (
                              <p className="max-lg:bg-white/80 p-1 rounded-md">
                                {errorMessages.name.empty}
                              </p>
                            )}
                          </div>
                        </div>
                        <div
                          id="lastname"
                          className="flex flex-col w-full p-2 gap-1 bgpurple-500"
                        >
                          <input
                            id="fieldLastName"
                            className={`bg-white w-full p-3 text-[#828282] border-2  ${
                              errorMessages.lastname.isError ||
                              errorMessages.lastname.isEmpty
                                ? "border-red-500"
                                : errorMessages.lastname.isValid
                                ? "border-green-500"
                                : "border-[#828282]"
                            } outline-none rounded-full max-lg:drop-shadow-[0px_1.8px_1.8px_rgba(0,0,0,1)]`}
                            type="text"
                            placeholder="Last Name"
                            onChange={(e) => {
                              handleFieldChange("lastname", e);
                            }}
                          />
                          <div className="text-red-500 text-xs px-4 min-h-[25px]">
                            {errorMessages.lastname.isError && (
                              <p className="max-lg:bg-white/80 p-1 rounded-md">
                                {errorMessages.lastname.error}
                              </p>
                            )}
                            {errorMessages.lastname.isEmpty && (
                              <p className="max-lg:bg-white/80 p-1 rounded-md">
                                {errorMessages.lastname.empty}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                      <div
                        id="email"
                        className="flex w-full p-2 flex-col gap-1"
                      >
                        <input
                          id="fieldEmail"
                          className={`bg-white w-full p-3 text-[#828282] border-2  ${
                            errorMessages.email.isError ||
                            errorMessages.email.isEmpty
                              ? "border-red-500"
                              : errorMessages.email.isValid
                              ? "border-green-500"
                              : "border-[#828282]"
                          } outline-none rounded-full max-lg:drop-shadow-[0px_1.8px_1.8px_rgba(0,0,0,1)]`}
                          type="text"
                          placeholder="Email"
                          onChange={(e) => {
                            handleFieldChange("email", e);
                          }}
                        />
                        <div className="text-red-500 text-xs px-4 min-h-[25px]">
                          {errorMessages.email.isError && (
                            <p className="max-lg:bg-white/80 p-1 rounded-md">
                              {errorMessages.email.error}
                            </p>
                          )}
                          {errorMessages.email.isEmpty && (
                            <p className="max-lg:bg-white/80 p-1 rounded-md">
                              {errorMessages.email.empty}
                            </p>
                          )}
                        </div>
                      </div>
                      <div id="password" className="flex flex-col w-full">
                        <div
                          id="createPassword"
                          className="flex w-full p-2 relative flex-col gap-1"
                        >
                          <input
                            id="fieldPassword"
                            className={`bg-white w-full p-3 text-[#828282] border-2  ${
                              errorMessages.password.isError ||
                              errorMessages.password.isEmpty
                                ? "border-red-500"
                                : errorMessages.password.isValid
                                ? errorMessages.confirmPassword.isMatch
                                  ? "border-green-500"
                                  : "border-red-500"
                                : "border-[#828282]"
                            } outline-none rounded-full max-lg:drop-shadow-[0px_1.8px_1.8px_rgba(0,0,0,1)]`}
                            type={`${showPassword ? "text" : "password"}`}
                            placeholder="Create Password"
                            onChange={(e) => {
                              handleFieldChange("password", e);
                            }}
                          />
                          <div className="flex bgred-200 justify-center items-center p-2 absolute right-4 top-3">
                            {showPassword ? (
                              <FaEye
                                className="text-gray-700 text-2xl cursor-pointer"
                                onClick={() => togglePassword("password")}
                              />
                            ) : (
                              <FaEyeSlash
                                className="text-gray-700 text-2xl cursor-pointer"
                                onClick={() => togglePassword("password")}
                              />
                            )}
                          </div>
                          <div className="text-red-500 w[90%] text-xs fontbold px-4 min-h-[25px]  max-lg:rounded-md">
                            {errorMessages.password.isError && (
                              <p className="max-lg:bg-white/80 rounded-md p-1 ">
                                {errorMessages.password.error}
                              </p>
                            )}
                            {errorMessages.password.isEmpty && (
                              <p className="max-lg:bg-white/80 p-1 rounded-md">
                                {errorMessages.password.empty}
                              </p>
                            )}
                          </div>
                        </div>
                        <div
                          id="confirmPassword"
                          className="flex w-full p-2 relative flex-col gap-1"
                        >
                          <input
                            id="fieldConfirmPassword"
                            className={`bg-white w-full p-3 text-[#828282] border-2  ${
                              errorMessages.confirmPassword.isError ||
                              errorMessages.confirmPassword.isEmpty
                                ? "border-red-500"
                                : errorMessages.confirmPassword.isValid
                                ? errorMessages.confirmPassword.isMatch
                                  ? "border-green-500"
                                  : "border-red-500"
                                : "border-[#828282]"
                            } outline-none rounded-full max-lg:drop-shadow-[0px_1.8px_1.8px_rgba(0,0,0,1)]`}
                            type={`${
                              showConfirmPassword ? "text" : "password"
                            }`}
                            placeholder="Confirm Password"
                            onChange={(e) => {
                              handleFieldChange("confirmPassword", e);
                            }}
                          />
                          <div className="flex bgred-200 justify-center items-center p-2 absolute right-4 top-3">
                            {showConfirmPassword ? (
                              <FaEye
                                className="text-gray-700 text-2xl cursor-pointer "
                                onClick={() =>
                                  togglePassword("confirmPassword")
                                }
                              />
                            ) : (
                              <FaEyeSlash
                                className="text-gray-700 text-2xl cursor-pointer "
                                onClick={() =>
                                  togglePassword("confirmPassword")
                                }
                              />
                            )}
                          </div>
                          <div className="text-red-500 w[90%] text-xs fontbold px-4 min-h-[25px]  max-lg:rounded-md">
                            {errorMessages.confirmPassword.isError && (
                              <p className="max-lg:bg-white/80 rounded-md p-1 ">
                                {errorMessages.confirmPassword.error}
                              </p>
                            )}
                            {errorMessages.confirmPassword.isEmpty && (
                              <p className="max-lg:bg-white/80 p-1 rounded-md">
                                {errorMessages.confirmPassword.empty}
                              </p>
                            )}
                            {!errorMessages.confirmPassword.isMatch && (
                              <p className="max-lg:bg-white/80 p-1 rounded-md">
                                {errorMessages.confirmPassword.match}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                      <div
                        id="phone"
                        className="flex flex-col w-full h-full gap-1 p-2 bggreen-400"
                      >
                        <div className="flex max-sm:flex-col w-full h-full bgred-400 gap-2 p-2">
                          <div className=" bgred-300 h-[50px] ">
                            <AreaCodeSelector
                              setAreaCode={setAreaCode}
                              handleBuildPhone={handleBuildPhone}
                            />
                          </div>
                          <input
                            id="fieldPhone"
                            className={`bg-white w-full p-3 text-[#828282] border-2  ${
                              errorMessages.phone.isError ||
                              errorMessages.phone.isEmpty
                                ? "border-red-500"
                                : errorMessages.phone.isValid
                                ? "border-green-500"
                                : "border-[#828282]"
                            } outline-none rounded-full max-lg:drop-shadow-[0px_1.8px_1.8px_rgba(0,0,0,1)]`}
                            type="text"
                            placeholder="Phone"
                            onChange={(e) => {
                              handleBuildPhone("number", e.target.value);
                            }}
                          />
                        </div>
                        <div className="text-red-500 w[90%] text-xs fontbold px-4 min-h-[25px]  max-lg:rounded-md">
                          {errorMessages.phone.isError && (
                            <p className="max-lg:bg-white/80 rounded-md p-1 ">
                              {errorMessages.phone.error}
                            </p>
                          )}
                          {errorMessages.phone.isEmpty && (
                            <p className="max-lg:bg-white/80 p-1 rounded-md">
                              {errorMessages.phone.empty}
                            </p>
                          )}
                        </div>
                      </div>
                      <div id="role">
                        {[
                          {
                            name: "Project Manager",
                            id: "checkPM",
                            role: "PM",
                          },
                          { name: "Designer", id: "checkDS", role: "DS" },
                          {
                            name: "Quality Assurance",
                            id: "checkQA",
                            role: "QA",
                          },
                        ].map(({ name, id, role }) => (
                          <div key={id} className="flex gap-2 items-center">
                            <p>{name}</p>
                            <input
                              className="w-3 h-3 appearance-none bg-gray-400 cursor-pointer checked:bg-[#858e5b] checked:border-2 checked:rounded checked:border-[#858e5b]"
                              id={id}
                              name={id}
                              type="checkbox"
                              checked={formData.role === role} // Verifica con formData.role en lugar de selectedRole
                              onChange={() => handleSelect(role)} // Pasa "role" en lugar de "name"
                              disabled={
                                formData.role !== "" && formData.role !== role
                              } // Deshabilita los otros checkboxes
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </form>
                </ModalBody>
                <ModalFooter>
                  <button
                    className="px-12 py-2 font-bold text-white bg-[#5ea789] rounded-bl-2xl rounded-tr-2xl hover:bg-green-800 max-lg:drop-shadow-[0px_1.8px_1.8px_rgba(0,0,0,1)]"
                    onClick={(e) => {
                      e.preventDefault();
                      handleCreateAccount();
                    }}
                  >
                    {isLoadingUser ? (
                      <div className="flex gap-2">
                        <Spinner color="warning" size="sm" />
                        Signing up...
                      </div>
                    ) : (
                      "Create Account"
                    )}
                  </button>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>
      </div>
    </div>
  );
};

export default AddUser;
