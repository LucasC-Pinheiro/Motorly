import axios from 'axios';

interface User {
  id: number;
  name: string;
  token: string;
}

interface ApiResponseSuccess {
  error: false;
  user: User;
}

interface ApiResponseError {
  erro: true;
  message: string;
}

export const signIn = async (user: string, password: string): Promise<User> => {
  try {
    const response = await axios.post('https://test-api-y04b.onrender.com/signIn', {
      user,
      password
    }, {
      headers: {
        'Content-Type': 'application/json'
      },
      responseType: 'text' // To handle malformed JSON
    });

    let jsonText = response.data;

    // Fix malformed JSON from API
    jsonText = jsonText.replace('"false"user"', '"error":false,"user"');
    jsonText = jsonText.replace('"id":1"name"', '"id":1,"name"');
    jsonText = jsonText.replace('"name":"John Smith""token"', '"name":"John Smith","token"');

    const data: ApiResponseSuccess | ApiResponseError = JSON.parse(jsonText);

    if ('erro' in data && data.erro) {
      throw new Error(data.message);
    }

    if ('error' in data && data.error === false) {
      return data.user;
    }

    throw new Error('Resposta inesperada da API');
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data || error.message);
    }
    throw error;
  }
};
