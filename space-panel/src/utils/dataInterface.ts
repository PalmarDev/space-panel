export interface ApiResponse<T = unknown> {
  data?: T;
  message?: string; // Agregamos 'message' como opcional
  sessionUrl?: string;
  users?: UserInfoByRole[] | undefined;
  projects?: Project[] | undefined;
  files?: File[] | null;
  questionnaire?: {
    questions?: question[] | null;
  };
}

export interface ApiError {
  response?: {
    data?: {
      message?: string;
      error?: string;
      statusCode?: number;
    };
  };
  message?: string;
}

export interface CreateCustomer {
  name: string;
  lastname: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: {
    areaCode: string;
    number: string;
  };
  skype: string;
  address: string;
  birthdate: string;
}

export interface Customer {
  _id: string;
  name: string;
  lastname: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: {
    areaCode: string;
    number: string;
  };
  skype: string;
  address: string;
  birthdate: string;
}

export interface FilteredCustomerInfo {
  name: string;
  lastname: string;
  email: string;
  phone: {
    areaCode: string;
    number: string;
  };
  skype: string;
}

export interface CreateUser {
  name: string;
  lastname: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: {
    areaCode: string;
    number: string;
  };
  role: string;
}

export interface User {
  _id: string;
  name: string;
  lastname: string;
  email: string;
  password: string;
  phone: {
    areaCode: string;
    number: string;
  };
  skype?: string;
  address?: string;
  birthdate?: string;
  role: string;
  picture: string;
}

export interface Extra {
  _id: string;
  name: string;
  description: string;
  items: string[];
  cost: number;
  price: number;
  isActive: boolean;
}

export interface SelectedExtra {
  extra: string;
  isActive: boolean;
  price: number;
  name: string;
}

export interface Area {
  nameArea: string;
  isActive: boolean;
}

export interface Product {
  _id: string;
  name: string;
  type: string;
  area: number;
  image: string;
  include: string[];
  extra: string[];
  cost: number;
  price: number;
  picture: string;
}

export interface Transaction {
  _id: string;
  purchase: DetailedPurchase;
  status: string;
  amount: number;
  createdAt: string;
  updatedAt: string;
  currency: string;
}

export interface CreatePurchase {
  customer: string;
  product: string;
  selectedAreas: [
    {
      nameArea: string;
      isActive: boolean;
    },
    {
      nameArea: string;
      isActive: boolean;
    }
  ];
  extras: SelectedExtra[];
  total: number;
  status: string;
  isActive: boolean;
  inProject: boolean;
}

export interface Purchase {
  name: string;
  customer: {
    name: string;
    lastname: string;
    email: string;
    _id: string;
  };
  product: string;
  selectedAreas: [
    {
      nameArea: string;
      isActive: boolean;
    },
    {
      nameArea: string;
      isActive: boolean;
    }
  ];
  extras: SelectedExtra[];
  total: number;
  status: string;
  isActive: boolean;
  inProject: boolean;
}

export interface DetailedPurchase {
  _id?: string;
  customer?: string;
  product?: string;
  extras?: {
    extra?: string;
    isActive?: boolean;
    _id?: string;
  }[];
  selectedAreas?: {
    nameArea?: string;
    isActive?: boolean;
    _id?: string;
  }[];
  total?: number;
  status?: string;
  isActive?: boolean;
  softDelete?: boolean;
  deletedAt?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface createQuestionnaires {
  category: string[];
  //questions: [{}];
  isComplete: boolean;
  softDelete: boolean;
  deletedAt: string;
}

export interface createProject {
  purchaseId: string;
}

export interface Project {
  _id: string;
  name: string;
  description: {
    name: string;
    type: string;
    extras: string[];
    areas: string[];
  };
  steps: {
    _id: string;
    step: string;
    information: { status: string; isComplete: boolean }[];
    content: { file: string; text: string; date: Date }[];
    isActive: boolean;
  }[];
  questionnaire: {
    _id: string;
    category: string[];
    questions: question[];
    isComplete: boolean;
    softDelete: boolean;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
  };
  purchase: {
    _id: string;
    customer: string;
    product: string;
    extras: {
      extra: string;
      isActive: boolean;
      _id: string;
    }[];
    selectedAreas: {
      nameArea: string;
      isActive: boolean;
      _id: string;
    }[];
    total: number;
    status: string;
    isActive: boolean;
    softDelete: boolean;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
  };
  team: {
    pm: UserInfoByRole | null;
    ds: UserInfoByRole | null;
    qa: UserInfoByRole | null;
  };
  isActive: boolean;
  softDelete: boolean;
  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectInformation {
  _id: string;
  name: string;
  description: {
    name: string;
    type: string;
    extras: string[];
    areas: string[];
  };
  questionnaire: {
    _id: string;
    category: string[];
    questions: question[];
    isComplete: boolean;
    softDelete: boolean;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
  };
  isActive: boolean;
}

export interface GetProjectsByPurchasesId {
  _id: string;
  name: string;
  description: {
    name: string;
    type: string;
    extras: string[];
    areas: string[];
  };
  steps: {
    _id: string;
    step: string;
    information: { status: string; isComplete: boolean }[];
    content: { file: string; text: string; date: Date }[];
    isActive: boolean;
  }[];
  questionnaire: {
    _id: string;
    category: string[];
    questions: question[];
    isComplete: boolean;
    softDelete: boolean;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
  };
  purchase: {
    _id: string;
    customer: string;
    product: string;
    extras: {
      extra: string;
      isActive: boolean;
      _id: string;
    }[];
    selectedAreas: {
      nameArea: string;
      isActive: boolean;
      _id: string;
    }[];
    total: number;
    status: string;
    isActive: boolean;
    softDelete: boolean;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
  };
  team: {
    pm: string;
    ds: string;
    qa: string;
  };
  isActive: boolean;
  softDelete: boolean;
  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface question {
  quest: string; // Pregunta
  category: string; // Categoría (Frontyard, Backyard, etc.)
  type: string; // Tipo de pregunta (Abierta, Seleccion, etc.)
  notes?: { note: string }[]; // Nota adicional
  selecteds?: { selected: string }[]; // Si es una pregunta con selección
  select?: boolean;
  people?: number; // Número de personas asociadas
  files?: string[]; // Archivos subidos por el cliente
  questionnaireId: string | undefined;
}
export interface File {
  _id: string;
  createdAt: Date;
  deletedAt: Date | null;
  filename: string;
  originalname: string;
  path: string;
  project: string;
  softDelete: boolean;
  updatedAt: Date;
  category: string;
}

export interface UserInfoByRole {
  _id: string;
  name: string;
  lastname: string;
  email: string;
  phone: {
    areaCode: string;
    number: string;
  };
}

export interface Development {
  createdAt?: Date;
  dataPm?: { description?: string; userId?: string; _id?: string }[];
  dataDs?: {
    description?: string;
    userId?: string;
    _id?: string;
    files?: string[];
  }[];
  dataQa?: { description?: string; userId?: string; _id?: string }[];
  deliveryDate?: [];
  description?: string;
  finalDesign?: [];
  isActive?: boolean;
  name?: string;
  project?: string;
  projectDelivery?: [];
  revision?: [];
  softDelete?: boolean;
  updatedAt?: Date;
  _id?: string;
}
