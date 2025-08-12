import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users =
        [
            { "id": 1, "name": "Alice Johnson", "email": "alice.johnson@example.com", "role": "ADMIN" },
            { "id": 2, "name": "Bob Smith", "email": "bob.smith@example.com", "role": "INTERN" },
            { "id": 3, "name": "Charlie Brown", "email": "charlie.brown@example.com", "role": "ENGINEER" },
            { "id": 4, "name": "Diana King", "email": "diana.king@example.com", "role": "ENGINEER" },
            { "id": 5, "name": "Ethan Wright", "email": "ethan.wright@example.com", "role": "ENGINEER" },
            { "id": 6, "name": "Fiona Clark", "email": "fiona.clark@example.com", "role": "INTERN" },
            { "id": 7, "name": "George Lee", "email": "george.lee@example.com", "role": "INTERN" },
            { "id": 8, "name": "Hannah Scott", "email": "hannah.scott@example.com", "role": "INTERN" },
            { "id": 9, "name": "Ian Turner", "email": "ian.turner@example.com", "role": "ADMIN" },
            { "id": 10, "name": "Julia Adams", "email": "julia.adams@example.com", "role": "ENGINEER" }
        ]

    findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
        if (role) {
            const rolesArray = this.users.filter(user => user.role === role)
            if (rolesArray.length === 0) throw new NotFoundException('User Role Not Found')
            return rolesArray
        }
        return this.users
    }

    findOne(id: number) {
        const user = this.users.find(user => user.id === id)
        if (!user) throw new NotFoundException('User Not Found')
        return user
    }

    create(createUserDto: CreateUserDto) {
        const usersByHighestId = [...this.users].sort((a, b) => b.id - a.id); // sort descending
        const newUser = {
            id: usersByHighestId.length ? usersByHighestId[0].id + 1 : 1, // handle empty array
            ...createUserDto
        };
        this.users.push(newUser);
        return newUser;
    }

    update(
        id: number,
        updateUserDto: UpdateUserDto
    ) {
        this.users = this.users.map(user =>
            user.id === id ? { ...user, ...updateUserDto } : user
        );

        return this.users.find(user => user.id === id);
    }

    delete(id: number) {
        const userToDelete = this.users.find(user => user.id === id);

        if (!userToDelete) {
            return null; // or throw an error if you want strict handling
        }

        this.users = this.users.filter(user => user.id !== id);

        return userToDelete; // return the deleted user for confirmation
    }

}

