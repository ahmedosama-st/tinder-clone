import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from '../../src/auth.service';
import { Repository } from 'typeorm';
import { User } from '@entities/user.entity';
import { getRepositoryToken } from '@nestjs/typeorm';

describe('AuthService', () => {
  let service: AuthService;
  let repo: jest.Mocked<Repository<User>>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: getRepositoryToken(User),
          useValue: {
            findOne: jest.fn(),
            save: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    repo = module.get(getRepositoryToken(User));
  });

  it('should register a new user', async () => {
    repo.findOne.mockResolvedValue(null);
    repo.save.mockResolvedValue(
      repo.create({
        id: '9220d791-162c-4aae-a5ca-48f31af4843a',
        email: 'test@example.com',
      }),
    );

    const result = await service.register({
      email: 'test@example.com',
      password: 'password',
      firstName: 'Ahmed',
      lastName: 'Osama',
    });

    expect(result.user.email).toBe('test@example.com');
    expect(repo.save).toHaveBeenCalled();
  });

  it('should throw if email already exists', async () => {
    repo.findOne.mockResolvedValue(
      repo.create({
        email: 'test@example.com',
        password: 'password',
      }),
    );

    await expect(
      service.register({
        email: 'test@example.com',
        password: 'password',
        firstName: 'X',
        lastName: 'Y',
      }),
    ).rejects.toThrow('Email already in use');
  });
});
