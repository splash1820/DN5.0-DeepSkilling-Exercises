import './App.css';

const courseDetails = [
  { title: 'Angular', date: '4/5/2021' },
  { title: 'React', date: '6/3/2021' },
];

const bookDetails = [
  { title: 'Master React', price: '670' },
  { title: 'Deep Dive into Angular 11', price: '800' },
  { title: 'Mongo Essentials', price: '450' },
];

const blogDetails = [
  { title: 'React Learning', author: 'Stephen Biz', text: 'Welcome to learning React!' },
  { title: 'Installation', author: 'Schewzdneier', text: 'You can install React from npm.' },
];

function DetailColumn({ title, items, renderItem }) {
  return (
    <section className="column">
      <h2>{title}</h2>
      {items.map((item) => renderItem(item))}
    </section>
  );
}

function App() {
  return (
    <div className="App">
      <div className="layout">
        <DetailColumn
          title="Course Details"
          items={courseDetails}
          renderItem={(item) => (
            <div key={item.title} className="entry">
              <h3>{item.title}</h3>
              <p>{item.date}</p>
            </div>
          )}
        />

        <DetailColumn
          title="Book Details"
          items={bookDetails}
          renderItem={(item) => (
            <div key={item.title} className="entry">
              <h3>{item.title}</h3>
              <p>{item.price}</p>
            </div>
          )}
        />

        <DetailColumn
          title="Blog Details"
          items={blogDetails}
          renderItem={(item) => (
            <div key={item.title} className="entry blog-entry">
              <h3>{item.title}</h3>
              <p className="author">{item.author}</p>
              <p className="message">{item.text}</p>
            </div>
          )}
        />
      </div>
    </div>
  );
}

export default App;
