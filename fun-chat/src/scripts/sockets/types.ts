export type UserCredentials = {
  login: string;
  password: string;
};

export type UserStatus = {
  login: string;
  isLogined: boolean;
  unreadMessages?: number;
};

export type MessageType =
  | 'USER_LOGIN'
  | 'USER_LOGOUT'
  | 'USER_EXTERNAL_LOGIN'
  | 'USER_EXTERNAL_LOGOUT'
  | 'USER_ACTIVE'
  | 'USER_INACTIVE'
  | 'ERROR'
  | 'MSG_SEND'
  | 'MSG_EDIT'
  | 'MSG_DELETE'
  | 'MSG_FROM_USER'
  | 'MSG_READ';

export type ServerErrorPesponse = {
  id: string;
  type: MessageType;
  payload: {
    error: string;
  };
};

export type RequestMessage<TPayload> = {
  id: string;
  type: MessageType;
  payload: TPayload;
};

export type ResponseMessage<TPayload> = {
  id: string | null;
  type: MessageType;
  payload: TPayload;
};

export type UserLoginPayload = {
  user: UserCredentials;
};

export type UserLogoutPayload = {
  user: UserCredentials;
};

export type LoginResponsePayload = {
  user: UserStatus;
};

export type ActiveUsersPayload = {
  users: UserStatus[];
};

export type InactiveUsersPayload = {
  users: UserStatus[];
};

export type ExternalUserPayload = {
  user: UserStatus;
};

export type ErrorPayload = {
  error: string;
};

export type NullPayload = null;

export type RequestMessagePayload = {
  message: {
    to: string;
    text: string;
  };
};

export type ResponseMessageSend = {
  id: string;
  type: MessageType;
  payload: {
    message: message;
  };
};

export type RequestMessageEditPayload = {
  message: {
    id: string;
    text: string;
  };
};

export type ResponseMessageEdit = {
  id: string;
  type: MessageType;
  payload: {
    message: {
      id: string;
      text: string;
      status: {
        isEdited: boolean;
      };
    };
  };
};

export type ResponseMessageReaded = {
  id: string;
  type: MessageType;
  payload: {
    message: {
      id: string;
      text: string;
      status: {
        isReaded: boolean;
      };
    };
  };
};

export type RequestMessageDeletePayload = {
  message: {
    id: string;
  };
};

export type RequestMessageReadPayload = {
  message: {
    id: string;
  };
};

export type ResponseMessageDelete = {
  id: string;
  type: MessageType;
  payload: {
    message: {
      id: string;
      status: {
        isDeleted: boolean;
      };
    };
  };
};

export type RequestMessageFromUserPayload = {
  user: {
    login: string;
  };
};

export type ResponseMessageFromUser = {
  id: string;
  type: MessageType;
  payload: {
    messages: message[];
  };
};

export type message = {
  id: string;
  from: string;
  to: string;
  text: string;
  datetime: number;
  status: {
    isDelivered: boolean;
    isReaded: boolean;
    isEdited: boolean;
  };
};
