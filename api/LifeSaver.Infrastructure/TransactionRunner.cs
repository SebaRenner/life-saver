using LifeSaver.Application;

namespace LifeSaver.Infrastructure;

public class TransactionRunner : ITransactionRunner
{
    private readonly AppDbContext _context;

    public TransactionRunner(AppDbContext context)
    {
        _context = context;
    }

    public async Task<T> ExecuteAsync<T>(Func<Task<T>> action, CancellationToken cancellationToken = default)
    {
        await using var transaction = await _context.Database.BeginTransactionAsync(cancellationToken);

        var result = await action();

        await transaction.CommitAsync(cancellationToken);

        return result;
    }
}