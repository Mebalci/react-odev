import axios from 'axios';

const getData = async (userId) => {
    if (typeof userId !== 'number') {
        throw new Error('User Id Sayı Olamalı');
    }

    const getResponse = await axios.get(
        `https://jsonplaceholder.typicode.com/users/${userId}`);

    const postResponse = await axios.get(
        "https://jsonplaceholder.typicode.com/posts",{ params: {userId} }
    );

    const userGet = getResponse.data;
    const userPosts = postResponse.data;

    return { ...userGet, posts:userPosts};
}

export default getData ;
   
