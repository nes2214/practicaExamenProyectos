## Exemple de crides amb cURL:

* **GET**:

```bash
curl -X GET http://localhost:3000/api/projects
```

```bash
curl -X GET http://localhost:3000/api/projects/category/
```

```bash
curl -X GET http://localhost:3000/api/projects/
```


* **POST**:

```bash
curl -X POST http://localhost:3000/api/project \
-H "Content-Type: application/json" \
-d '{
  "name":"Polars-bio",
  "description":"Python library that enables fast, parallel and out-of-core operations on large genomic interval datasets.",
  "category":"library",
  "url":"https://github.com/biodatageeks/polars-bio",
  "year":2024
}'
```

* **PUT**:

```bash
curl -X PUT http://localhost:3000/api/project/7 \
-H "Content-Type: application/json" \
-d '{
  "name":"Polars",
  "description":"High-performance Python library for scalable datasets processing.",
  "url":"https://pola.rs/",
  "year":2021
}'
```

* **DELETE**:

```bash
curl -X DELETE http://localhost:3000/api//project/3
```