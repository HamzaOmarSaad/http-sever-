import fsp from "fs/promises";
import http from "http";

//===============CRUD==========================================

const server = http.createServer(async (req, res) => {
  const { url, method } = req;

  if (url == "/users" && method == "GET") {
    const data = await fsp.readFile("./user.json");
    res.write(data);
    res.end();
  } else if (url.startsWith("/users/") && method === "GET") {
    const id = Number(url.split("/")[2]);
    const users = JSON.parse(await fsp.readFile("./user.json", "utf8"));

    const user = users.find((u) => u.id === id);
    if (!user) {
      res.end("no such user");
      return;
    }

    res.end(JSON.stringify(user));
  } else if (url == "/users" && method == "POST") {
    let data = "";
    req.on("data", (chunck) => {
      data += chunck;
    });
    req.on("end", async () => {
      if (!data) {
        res.end("request body is empty");
        return;
      }
      const AllUsers = JSON.parse(await fsp.readFile("./user.json", "utf-8"));
      const NewUser = JSON.parse(data);

      const emailExists = AllUsers.find((u) => u.email === NewUser.email);
      if (emailExists) {
        res.write("email already exist ");
        res.end();
        return;
      } else {
        AllUsers.push({
          id: (AllUsers[AllUsers.length - 1]?.id || 0) + 1,
          name: NewUser.name,
          age: NewUser.age,
          email: NewUser.email,
        });
        await fsp.writeFile("./user.json", JSON.stringify(AllUsers));

        res.write("user add succefully");
        res.end();
      }
    });
  } else if (url.startsWith("/users/") && method == "PATCH") {
    let data = "";
    req.on("data", (chunck) => {
      data += chunck;
    });
    req.on("end", async () => {
      let parsedData = JSON.parse(data);
      const id = Number(url.split("/")[2]);

      const AllUsers = JSON.parse(await fsp.readFile("./user.json", "utf-8"));
      const INputId = AllUsers.findIndex((u) => u.id === id);

      if (INputId == -1) {
        res.write("no such a user");
        res.end();
        return;
      }
      if (parsedData.email) {
        const emailExists = AllUsers.find(
          (u) => u.email === parsedData.email && u.id !== id
        );
        if (emailExists) {
          res.write("email already exists");
          res.end();
          return;
        } else {
          AllUsers[INputId].email = parsedData.email;
        }
      }
      if (parsedData.name) AllUsers[INputId].name = parsedData.name;

      if (parsedData.age) AllUsers[INputId].age = parsedData.age;

      await fsp.writeFile("./user.json", JSON.stringify(AllUsers));

      res.write("user edited succefully");
      res.end();
    });
  } else if (url.startsWith("/users/") && method == "DELETE") {
    const id = Number(url.split("/")[2]);

    const AllUsers = JSON.parse(await fsp.readFile("./user.json", "utf-8"));
    const INputId = AllUsers.findIndex((u) => u.id === id);

    if (INputId == -1) {
      res.write("no such a user");
      res.end();
      return;
    }

    AllUsers.splice(INputId, 1);

    await fsp.writeFile("./user.json", JSON.stringify(AllUsers));

    res.write("user deleted  succefully");
    res.end();
  } else {
    res.write("route not found ");
    res.end();
  }
});

server.listen(3000, () => {
  console.log("server is running");
});
