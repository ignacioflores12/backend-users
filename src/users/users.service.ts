import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

  private users = [
    {
      id: 1,
      nombre: 'Juan',
      edad: 20,
    },
    {
      id: 2,
      nombre: 'Ana',
      edad: 25,
    },
  ];

  // GET
  findAll() {
    return this.users;
  }

  // POST
  create(user: any) {

    const newUser = {
      id: this.users.length + 1,
      ...user,
    };

    this.users.push(newUser);

    return {
      mensaje: 'Usuario creado correctamente',
      usuario: newUser,
    };
  }

  // PUT
  update(id: number, updateUser: any) {

    const user = this.users.find(
      user => user.id === id,
    );

    if (!user) {
      return {
        mensaje: 'Usuario no encontrado',
      };
    }

    user.nombre = updateUser.nombre;
    user.edad = updateUser.edad;

    return {
      mensaje: 'Usuario actualizado correctamente',
      usuario: user,
    };
  }

  // DELETE
  remove(id: number) {

    const index = this.users.findIndex(
      user => user.id === id,
    );

    if (index === -1) {
      return {
        mensaje: 'Usuario no encontrado',
      };
    }

    this.users.splice(index, 1);

    return {
      mensaje: 'Usuario eliminado correctamente',
    };
  }
}