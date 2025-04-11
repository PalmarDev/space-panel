"use client";

import apiClient from "./apiClients";

const NEXT_URL_API = process.env.NEXT_PUBLIC_NEXT_API_URL;

import {
  ApiResponse,
  ApiError,
  CreateCustomer,
  Customer,
  CreateUser,
  User,
  UserInfoByRole,
  Extra,
  Product,
  CreatePurchase,
  Purchase,
  DetailedPurchase,
  Transaction,
  createQuestionnaires,
  Project,
  createProject,
  GetProjectsByPurchasesId,
  question,
  Development,
} from "@/utils/dataInterface";

export const apiService = {
  createUser: async (user: CreateUser): Promise<ApiResponse<CreateUser>> => {
    try {
      const response = await apiClient.post(`${NEXT_URL_API}/users`, user);
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al crear el usuario:",
        err.response?.data || err.message
      );
      throw error;
    }
  },
  getUsers: async (): Promise<ApiResponse<User[]>> => {
    try {
      const response = await apiClient.get(`${NEXT_URL_API}/users`);
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener los usuarios:",
        err.response?.data || err.message
      );
      throw error;
    }
  },
  getUser: async (userId: string): Promise<ApiResponse<User>> => {
    try {
      const response = await apiClient.get(`${NEXT_URL_API}/users/${userId}`);
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener el usuario:",
        err.response?.data || err.message
      );
      throw error;
    }
  },
  getUsersByRole: async (
    role: string
  ): Promise<ApiResponse<UserInfoByRole[]>> => {
    try {
      const response = await apiClient.get(
        `${NEXT_URL_API}/users/role/${role}`
      );
      return response.data as ApiResponse<UserInfoByRole[]>;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener los diseñadores:",
        err.response?.data || err.message
      );
      throw error;
    }
  },
  createCustomer: async (
    customer: CreateCustomer
  ): Promise<ApiResponse<Customer>> => {
    try {
      const response = await apiClient.post(
        `${NEXT_URL_API}/customers`,
        customer
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al crear el cliente:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getCustomers: async (): Promise<ApiResponse<Customer[]>> => {
    try {
      const response = await apiClient.get(`${NEXT_URL_API}/customers`);
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener los clientes:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getCustomer: async (customerId: string): Promise<ApiResponse<Customer>> => {
    try {
      const response = await apiClient.get(
        `${NEXT_URL_API}/customers/${customerId}`
      );
      return response;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener el cliente:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getProducts: async (): Promise<ApiResponse<Product[]>> => {
    try {
      const response = await apiClient.get(`${NEXT_URL_API}/products`);
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener productos:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getExtras: async (): Promise<ApiResponse<Extra[]>> => {
    try {
      const response = await apiClient.get(`${NEXT_URL_API}/extras`);
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener extras:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  createPurchase: async (
    purchase: CreatePurchase
  ): Promise<ApiResponse<CreatePurchase>> => {
    try {
      const response = await apiClient.post(
        `${NEXT_URL_API}/purchases`,
        purchase
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al crear la compra:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  updatePurchaseStatus: async (
    purchaseId: string,
    status: string
  ): Promise<ApiResponse<Purchase>> => {
    try {
      const response = await apiClient.patch(
        `${NEXT_URL_API}/purchases/${purchaseId}`,
        {
          status,
        }
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al actualizar el estado de la compra:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  processPurchase: async (
    purchaseId: string
  ): Promise<ApiResponse<{ sessionUrl: string }>> => {
    try {
      const response = await apiClient.post(
        `${NEXT_URL_API}/process-purchase`,
        {
          purchaseId,
        }
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al procesar la compra:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getPurchases: async (): Promise<ApiResponse<Purchase[]>> => {
    try {
      const response = await apiClient.get(`${NEXT_URL_API}/purchases`);
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener compras:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getPurchasesByCustomerId: async (
    customerId: string
  ): Promise<ApiResponse<DetailedPurchase[]>> => {
    try {
      const response = await apiClient.get(
        `${NEXT_URL_API}/purchases/customer/${customerId}`
      );
      return response.data; // Asegúrate de que este `response.data` sea un array de compras
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener compras por cliente:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getTransactions: async (): Promise<ApiResponse<Transaction[]>> => {
    try {
      const response = await apiClient.get(`${NEXT_URL_API}/transactions`);
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener transacciones:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getTransactionByTransactionId: async (
    transactionId: string
  ): Promise<ApiResponse<Transaction>> => {
    try {
      const response = await apiClient.get(
        `${NEXT_URL_API}/transaction/purchase/${transactionId}`
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener transacción:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getTransactionByPurchaseId: async (
    purchaseId: string
  ): Promise<ApiResponse<Transaction>> => {
    try {
      const response = await apiClient.get(
        `${NEXT_URL_API}/transaction/purchase/${purchaseId}`
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener transacción:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  updateTransaction: async (
    transactionId: string,
    status: string
  ): Promise<ApiResponse<Transaction>> => {
    try {
      const response = await apiClient.patch(
        `${NEXT_URL_API}/transaction/${transactionId}`,
        { status }
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al actualizar la transacción:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getTransactionById: async (
    sessionId: string
  ): Promise<ApiResponse<Transaction>> => {
    try {
      const response = await apiClient.get(
        `${NEXT_URL_API}/transaction/${sessionId}`
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener transacción por ID:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  createQuestionnaire: async (
    questionnaire: createQuestionnaires
  ): Promise<ApiResponse<createQuestionnaires>> => {
    try {
      const response = await apiClient.post(
        `${NEXT_URL_API}/questionnaires`,
        questionnaire
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al crear el cuestionario:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getQuestionnaires: async (): Promise<ApiResponse<createQuestionnaires[]>> => {
    try {
      const response = await apiClient.get(`${NEXT_URL_API}/questionnaires`); // Cambia la URL si es necesario
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener cuestionarios:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getQuestionnaireById: async (
    questionnaireId: string
  ): Promise<ApiResponse<createQuestionnaires>> => {
    try {
      const response = await apiClient.get(
        `${NEXT_URL_API}/questionnaires/${questionnaireId}`
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener cuestionario por ID:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  updateQuestionnaire: async (
    questionnaireId: string,
    status: string
  ): Promise<ApiResponse<createQuestionnaires>> => {
    try {
      const response = await apiClient.patch(
        `${NEXT_URL_API}/questionnaires/${questionnaireId}`,
        { status }
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al actualizar el cuestionario:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  createProject: async (
    project: createProject
  ): Promise<ApiResponse<createProject>> => {
    try {
      const response = await apiClient.post(
        `${NEXT_URL_API}/projects`,
        project
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al crear el proyecto:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getProjects: async (): Promise<ApiResponse<Project[]>> => {
    try {
      const response = await apiClient.get(`${NEXT_URL_API}/projects`); // Cambia la URL si es necesario
      return response.data as ApiResponse<Project[]>;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener proyectos:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getProjectById: async (projectId: string): Promise<Project> => {
    try {
      const response = await apiClient.get(
        `${NEXT_URL_API}/projects/${projectId}`
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener el proyecto:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  updateProject: async (
    projectId: string,
    status: string
  ): Promise<ApiResponse<createProject>> => {
    try {
      const response = await apiClient.patch(
        `${NEXT_URL_API}/projects/${projectId}`,
        {
          status,
        }
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al actualizar el proyecto:",
        err.response?.data || err.message
      );
      throw error;
    }
  },
  getProjectsByTeam: async (
    userId: string
  ): Promise<ApiResponse<Project[]>> => {
    try {
      const response = await apiClient.get(
        `${NEXT_URL_API}/projects/members/${userId}`
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.error(
        "Error al obtener proyectos:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getProjectByPurchasesId: async (
    purchaseId: string
  ): Promise<GetProjectsByPurchasesId> => {
    try {
      const response = await apiClient.get(
        `${NEXT_URL_API}/projects/purchase/${purchaseId}`
      );
      return response.data as GetProjectsByPurchasesId; // Asegura que TS entienda el tipo
    } catch (error) {
      throw error;
    }
  },
  getDevelopmentByProjectId: async (
    projectId: string
  ): Promise<{ development: Development; message: string }> => {
    try {
      const response = await apiClient.get(
        `${NEXT_URL_API}/developments/project/${projectId}`
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  updateDevelopmentByProjectId: async (
    projectId: string,
    development: Development
  ) => {
    try {
      const response = await apiClient.patch(
        `${NEXT_URL_API}/developments/project/${projectId}`,
        development
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log("Error al asignar el diseñador al proyecto:", err);
      throw error;
    }
  },

  createQuestion: async (
    question: question
  ): Promise<ApiResponse<question>> => {
    try {
      const response = await apiClient.post(
        `${NEXT_URL_API}/questions`,
        question
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al crear la pregunta:",
        err.response?.data || err.message
      );
      throw error;
    }
  },

  getFilesByProjectId: async (
    projectId: string
  ): Promise<ApiResponse<File[]>> => {
    try {
      const response = await apiClient.get(
        `${NEXT_URL_API}/files/${projectId}`
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al obtener archivos:",
        err.response?.data || err.message
      );
      throw error;
    }
  },
  assignDesignerToProject: async (projectId: string, designerId: string) => {
    try {
      const response = await apiClient.patch(
        `${NEXT_URL_API}/projects/team/${projectId}`,
        { designerId }
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log("Error al asignar el diseñador al proyecto:", err);
      throw error;
    }
  },

  uploadFiles: async (
    files: FormData,
    id: string
  ): Promise<ApiResponse<File[]>> => {
    try {
      console.log("1. files to submit in upload apiService: ");
      for (const pair of files.entries()) {
        console.log(pair[0], pair[1]); // Muestra cada clave y su valor
      }
      console.log("2. development id to upload: ", id);
      const response = await apiClient.patch(
        `${NEXT_URL_API}/development/upload/${id}`,
        files,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(
        "3. respuesta de la peticion uploadFiles apiService:",
        response
      );
      return response;
    } catch (error: unknown) {
      const err = error as ApiError;
      console.log(
        "Error al subir archivos:",
        err.response?.data || err.message
      );
      throw error;
    }
  },
};
