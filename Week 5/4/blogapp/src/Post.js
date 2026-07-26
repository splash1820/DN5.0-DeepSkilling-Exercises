import React from 'react';

class Post {
    constructor(id, title, body) {
        this.id = id;
        this.title = title;
        this.body = body;
    }
}

class Posts extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            posts: [new Post(0, 'Loading posts...', 'Please wait while the posts are fetched.')],
        };
    }

    loadPosts() {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Unable to load posts');
                }

                return response.json();
            })
            .then((data) => {
                const posts = data.map((post) => new Post(post.id, post.title, post.body));
                this.setState({ posts });
            })
            .catch((error) => {
                alert(error.message);
            });
    }

    componentDidMount() {
        this.loadPosts();
    }

    componentDidCatch(error) {
        alert(error.message);
    }

    render() {
        return (
            <div>
                <h1>Posts</h1>
                {this.state.posts.map((post) => (
                    <div key={post.id}>
                        <h2>{post.title}</h2>
                        <p>{post.body}</p>
                    </div>
                ))}
            </div>
        );
    }
}

export default Posts;